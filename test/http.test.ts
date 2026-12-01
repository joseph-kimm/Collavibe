import { spawn, type ChildProcess } from "node:child_process";
import { createServer } from "node:net";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const projectRoot = process.cwd();
let serverProcess: ChildProcess;
let tempDirectory: string;
let baseUrl: string;
let testPort: number;
let authCookie = "";

async function availablePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once("error", reject);
    probe.listen(0, "127.0.0.1", () => {
      const address = probe.address();
      if (!address || typeof address === "string") return reject(new Error("Could not allocate a test port."));
      probe.close((error) => error ? reject(error) : resolve(address.port));
    });
  });
}

async function waitForHealth() {
  const deadline = Date.now() + 8_000;
  while (Date.now() < deadline) {
    try {
      if ((await fetch(`${baseUrl}/health`)).ok) return;
    } catch {
      // The child process may still be starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  throw new Error("Timed out waiting for the HTTP MCP test server.");
}

function launchServer() {
  serverProcess = spawn(path.join(projectRoot, "node_modules/.bin/tsx"), ["server/http.ts"], {
    cwd: projectRoot,
    env: { ...process.env, HOST: "127.0.0.1", PORT: String(testPort), COLLAVIBE_DATA_PATH: path.join(tempDirectory, "state.json") },
    stdio: "ignore",
  });
}

async function stopServer() {
  if (!serverProcess || serverProcess.exitCode !== null) return;
  const exited = new Promise<void>((resolve) => serverProcess.once("exit", () => resolve()));
  serverProcess.kill("SIGTERM");
  await exited;
}

beforeAll(async () => {
  tempDirectory = await mkdtemp(path.join(os.tmpdir(), "collavibe-http-test-"));
  testPort = await availablePort();
  baseUrl = `http://127.0.0.1:${testPort}`;
  launchServer();
  await waitForHealth();
});

afterAll(async () => {
  await stopServer();
  await rm(tempDirectory, { recursive: true, force: true });
});

describe("Streamable HTTP transport", () => {
  it("serves the visual agent connection flow", async () => {
    const response = await fetch(baseUrl);
    expect(response.status).toBe(200);
    const html = await response.text();
    expect(html).toContain('id="agent-connect-dialog"');
    expect(html).toContain('id="project-form"');
    expect(html).toContain('id="feature-form"');
  });

  it("allows only the course video provider on the course page, without widening workspace frames", async () => {
    const courseResponse = await fetch(baseUrl + "/course");
    expect(courseResponse.headers.get("content-security-policy")).toContain("frame-src https://www.youtube-nocookie.com;");
    const workspaceResponse = await fetch(baseUrl);
    expect(workspaceResponse.headers.get("content-security-policy")).toContain("frame-src 'none';");
    const forumResponse = await fetch(baseUrl + "/course/community");
    expect(forumResponse.headers.get("content-security-policy")).toContain("frame-src 'none';");
  });

  it("does not reuse an old course shell based on serverless file timestamps", async () => {
    const response = await fetch(baseUrl + "/course", { headers: { "If-Modified-Since": "Sat, 20 Oct 2018 01:46:40 GMT", "If-None-Match": 'W/"old-course-version"' } });
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(response.headers.get("last-modified")).toBeNull();
    expect(await response.text()).toContain('id="session-select"');
  });

  it("initializes independent clients and persists shared state", async () => {
    const clientOne = new Client({ name: "http-one", version: "1.0.0" });
    const clientTwo = new Client({ name: "http-two", version: "1.0.0" });
    await Promise.all([
      clientOne.connect(new StreamableHTTPClientTransport(new URL(`${baseUrl}/mcp`))),
      clientTwo.connect(new StreamableHTTPClientTransport(new URL(`${baseUrl}/mcp`))),
    ]);

    const started = await clientOne.callTool({
      name: "start_collaboration_session",
      arguments: { repoPath: projectRoot, participant: "HTTP Test" },
    });
    expect(started.isError).not.toBe(true);
    const context = await clientTwo.callTool({ name: "get_project_context", arguments: { repoPath: projectRoot } });
    expect(context.isError).not.toBe(true);

    const unsignedStatus = await fetch(`${baseUrl}/api/auth/status`);
    expect(unsignedStatus.status).toBe(200);
    await expect(unsignedStatus.json()).resolves.toEqual({ authenticated: false });

    const signup = await fetch(`${baseUrl}/api/auth/signup`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: "HTTP Owner", email: "owner@example.com", password: "a-secure-test-password" }),
    });
    expect(signup.status).toBe(201);
    const sessionCookie = signup.headers.get("set-cookie")!;
    expect(sessionCookie).toContain("HttpOnly");
    expect(sessionCookie).toContain("SameSite=Strict");
    expect(sessionCookie).toContain("Path=/");
    expect(sessionCookie).toContain("Max-Age=2592000");
    authCookie = sessionCookie.split(";")[0];
    const signedStatus = await fetch(`${baseUrl}/api/auth/status`, { headers: { cookie: authCookie } });
    expect(signedStatus.status).toBe(200);
    await expect(signedStatus.json()).resolves.toEqual({ authenticated: true });
    const team = await fetch(`${baseUrl}/api/teams`, {
      method: "POST",
      headers: { "content-type": "application/json", cookie: authCookie },
      body: JSON.stringify({ name: "HTTP Team", repoPath: projectRoot }),
    });
    expect(team.status).toBe(201);

    const stateResponse = await fetch(`${baseUrl}/api/state`, { headers: { cookie: authCookie } });
    const state = await stateResponse.json() as { sessions: unknown[]; projects: Array<{ latestGit: Record<string, unknown> }> };
    expect(state.sessions).toHaveLength(1);
    expect(state.projects[0].latestGit).not.toHaveProperty("workingFileFingerprints");

    await Promise.all([clientOne.close(), clientTwo.close()]);
  });

  it("enforces the Streamable HTTP Accept header contract", async () => {
    const response = await fetch(`${baseUrl}/mcp`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }),
    });
    expect(response.status).toBe(406);
    await expect(response.json()).resolves.toMatchObject({ error: { message: expect.stringMatching(/accept both application\/json and text\/event-stream/i) } });
  });

  it("supports browser planning and rejects stale, cross-team, and cross-origin writes", async () => {
    const call = (pathname: string, method = "GET", body?: unknown, cookie = authCookie, headers = {}) => fetch(baseUrl + pathname, { method, headers: { "content-type": "application/json", cookie, ...headers }, ...(body ? { body: JSON.stringify(body) } : {}) });
    const dashboard = await (await call("/api/dashboard")).json();
    const teamId = dashboard.selectedTeam.id;
    const added = await call(`/api/teams/${teamId}/projects`, "POST", { name: "Planned project", repositoryUrl: "https://github.com/test-team/planned-project" });
    expect(added.status).toBe(201);
    const project = (await added.json()).project;
    const created = await call(`/api/teams/${teamId}/projects/${project.id}/features`, "POST", { title: "First planned feature", checklist: [{ text: "Verify behavior" }] });
    expect(created.status).toBe(201);
    const feature = (await created.json()).feature;
    const patch = { ...feature, owner: "HTTP Owner", expectedUpdatedAt: feature.updatedAt };
    const changed = await call(`/api/teams/${teamId}/features/${feature.id}`, "PATCH", patch);
    expect(changed.status).toBe(200);
    expect((await changed.json()).feature.owner).toBe("HTTP Owner");
    expect((await call(`/api/teams/${teamId}/features/${feature.id}`, "PATCH", patch)).status).toBe(409);
    expect((await call(`/api/teams/${teamId}`, "PATCH", { name: "Attacker rename" }, authCookie, { origin: "https://not-collavibe.example" })).status).toBe(403);
    const stranger = await call("/api/auth/signup", "POST", { name: "Stranger", email: "stranger@example.com", password: "a-different-test-password" }, "");
    const strangerCookie = stranger.headers.get("set-cookie")!.split(";")[0];
    expect((await call(`/api/teams/${teamId}/members`, "GET", undefined, strangerCookie)).status).toBe(403);
    expect((await call(`/api/teams/${teamId}/projects/${project.id}/features`, "POST", { title: "Unauthorized feature" }, strangerCookie)).status).toBe(403);
    expect((await call("/api/readiness")).status).toBe(200);
    expect((await call(`/api/teams/${teamId}/members`)).status).toBe(200);
  });

  it("requires a signed-in account for the team dashboard", async () => {
    const response = await fetch(`${baseUrl}/api/dashboard`);
    expect(response.status).toBe(401);
    await expect(response.json()).resolves.toEqual({ error: "Sign in to continue." });
  });

  it("persists dates, discussions and recoverable archive controls through the HTTP API", async () => {
    const call = (pathname: string, method = "GET", body?: unknown) => fetch(baseUrl + pathname, { method, headers: { "content-type": "application/json", cookie: authCookie }, ...(body ? { body: JSON.stringify(body) } : {}) });
    const dashboard = await (await call("/api/dashboard")).json(), team = dashboard.selectedTeam.id;
    const project = (await (await call(`/api/teams/${team}/projects`, "POST", { name: "Lifecycle project", repositoryUrl: "https://github.com/test-team/lifecycle-project" })).json()).project;
    const feature = (await (await call(`/api/teams/${team}/projects/${project.id}/features`, "POST", { title: "Lifecycle feature", priority: "urgent", dueDate: "2026-12-15" })).json()).feature;
    expect(feature.priority).toBe("urgent"); expect(feature.dueDate).toBe("2026-12-15");
    expect((await call(`/api/teams/${team}/projects/${project.id}/features`, "POST", { title: "Bad date", dueDate: "2026-02-30" })).status).toBe(400);
    const route = `/api/teams/${team}/features/${feature.id}/actions`;
    const commented = (await (await call(route, "POST", { action: "comment", text: "Discuss together", userId: "spoof", author: "Spoof" })).json()).feature;
    expect(commented.comments[0].author).not.toBe("Spoof"); expect(commented.comments[0].userId).toBe(dashboard.user.id);
    expect((await call(route, "POST", { action: "comment", text: " " })).status).toBe(400);
    const archived = (await (await call(route, "POST", { action: "archive", archived: true, expectedUpdatedAt: commented.updatedAt })).json()).feature;
    expect(archived.archivedAt).toBeTruthy();
    expect((await call(route, "POST", { action: "comment", text: "Archived write" })).status).toBe(409);
    const restored = (await (await call(route, "POST", { action: "archive", archived: false, expectedUpdatedAt: archived.updatedAt })).json()).feature;
    expect(restored.comments).toHaveLength(1);
    expect((await call(route, "POST", { action: "remove-comment", commentId: restored.comments[0].id })).status).toBe(200);
    const patch = { name: "Renamed lifecycle project", archived: true, expectedUpdatedAt: project.updatedAt };
    const changed = (await (await call(`/api/teams/${team}/projects/${project.id}`, "PATCH", patch)).json()).project;
    expect(changed.archivedAt).toBeTruthy();
    expect((await call(`/api/teams/${team}/projects/${project.id}`, "PATCH", patch)).status).toBe(409);
    expect((await call(`/api/teams/${team}/projects/${project.id}/features`, "POST", { title: "Archived write" })).status).toBe(409);
    const saved = await (await call("/api/dashboard")).json();
    expect(saved.projects.find((item: { id: string }) => item.id === project.id).name).toBe(patch.name);
    expect((await call(`/api/teams/${team}/projects/${project.id}`, "PATCH", { ...patch, archived: false, expectedUpdatedAt: changed.updatedAt })).status).toBe(200);
  });

  it("runs journals, tickets, meetings, private intake and reviewed publication with distinct user roles", async () => {
    const call = (pathname:string,method="GET",body?:unknown,cookie=authCookie,headers={})=>fetch(baseUrl+pathname,{method,headers:{"content-type":"application/json",cookie,...headers},...(body===undefined?{}:{body:JSON.stringify(body)})});
    const dashboard=await (await call("/api/dashboard")).json(),team=dashboard.selectedTeam.id;
    const session=dashboard.sessions[0],project=session.projectId;
    const base=`/api/teams/${team}/projects/${project}`;
    const signup=await call("/api/auth/signup","POST",{name:"Course learner",email:"course-learner@example.com",password:"course-learner-test-password"},"");
    const learner=signup.headers.get("set-cookie")!.split(";")[0];
    expect((await call("/api/teams/join","POST",{joinCode:dashboard.selectedTeam.joinCode},learner)).status).toBe(200);
    const stranger=await call("/api/auth/login","POST",{email:"stranger@example.com",password:"a-different-test-password"},"");
    const visitor=stranger.headers.get("set-cookie")!.split(";")[0];
    const learning=base+`/sessions/${session.id}/learning`;
    expect((await call(learning,"GET",undefined,"")).status).toBe(401);
    const note=(await (await call(learning+"/reflection","PUT",{text:"I changed the data model after feedback."},learner)).json()).record;
    expect(note.payload.humanWritten).toBe(false);
    expect(note.payload.authorship).toBe("unspecified");
    expect((await call(learning,"GET",undefined,visitor)).status).toBe(403);
    expect((await call(learning+"/comments","POST",{text:"Forbidden"},"")).status).toBe(401);
    expect((await call(learning+"/comments","POST",{text:"Forbidden"},visitor)).status).toBe(403);
    const commentResponse=await call(learning+"/comments","POST",{text:"Standalone question"},learner);
    expect(commentResponse.status).toBe(201);
    const comment=(await commentResponse.json()).record;
    expect(comment.payload.discussion).toBe(true);
    const discussionReply=await call(learning+"/replies","POST",{parentId:comment.id,text:"Standalone answer"});
    expect(discussionReply.status).toBe(201);
    expect((await discussionReply.json()).record.payload.rootId).toBe(comment.id);
    const reply=(await (await call(learning+"/replies","POST",{parentId:note.id,text:"What changed your reasoning?"})).json()).record;
    expect(reply.payload.parentId).toBe(note.id);
    const ticket=(await (await call(base+"/tickets","POST",{title:"Test the empty-data state"})).json()).ticket;
    expect(ticket.payload.status).toBe("planned");
    expect((await call(base+"/tickets","POST",{title:"Cross-origin write"},authCookie,{origin:"https://hostile.example"})).status).toBe(403);
    const meetingResponse=await call(base+"/meetings","POST",{title:"Planning discussion",transcript:"PRIVATE_MEETING_ONLY",consentConfirmed:true});expect(meetingResponse.status).toBe(201);
    const audio=await fetch(baseUrl+base+"/meetings/transcribe/audio",{method:"POST",headers:{cookie:authCookie,"content-type":"audio/wav"},body:new Uint8Array([1,2])});expect(audio.status).toBe(400);
    const intake=`/api/course/teams/${team}/intake`;
    expect((await call(intake,"PUT",{interests:"PRIVATE_INTAKE_ONLY",goals:"Learn data modeling",organizerConsent:true},learner)).status).toBe(200);
    expect((await call(`/api/course/teams/${team}/intakes`,"GET",undefined,learner)).status).toBe(403);
    expect(JSON.stringify(await (await call(`/api/course/teams/${team}/intakes`)).json())).toContain("PRIVATE_INTAKE_ONLY");
    const peerDashboard=JSON.stringify(await (await call("/api/dashboard","GET",undefined,learner)).json());expect(peerDashboard).not.toContain("PRIVATE_INTAKE_ONLY");expect(peerDashboard).not.toContain("PRIVATE_MEETING_ONLY");
    const fields={title:"Test project process",description:"A reviewed snapshot of our design work.",sessionIds:[session.id]};
    const preview=await (await call(base+"/portfolios/preview","POST",fields)).json();
    const published=await (await call(base+"/portfolios","POST",{...fields,previewHash:preview.previewHash,consentConfirmed:true})).json();
    const publicPath="/api/public/portfolios/"+published.id;
    const publicResponse=await call(publicPath,"GET",undefined,"");expect(publicResponse.status).toBe(200);
    const publicText=JSON.stringify(await publicResponse.json());expect(publicText).not.toContain("PRIVATE_INTAKE_ONLY");expect(publicText).not.toContain("PRIVATE_MEETING_ONLY");expect(publicText).not.toContain(note.payload.text);
    expect((await call(publicPath+"/feedback","POST",{text:"Why did you choose this design?",publicConsent:true},"")).status).toBe(401);
    expect((await call(publicPath+"/feedback","POST",{text:"Why did you choose this design?",publicConsent:true},visitor)).status).toBe(201);
    const storyPath=`/api/course/teams/${team}/stories`;
    const story=(await (await call(storyPath,"POST",{title:"Our design process",body:"We tried a small prototype and changed the data model after testing it with a partner."},learner)).json()).story;
    const storyPreview=await (await call(storyPath+"/"+story.id+"/preview","POST",{},learner)).json();
    expect((await call(storyPath+"/"+story.id+"/publish","POST",{previewHash:storyPreview.previewHash,expectedVersion:story.version,publicConsent:true},learner)).status).toBe(200);
    expect(JSON.stringify(await (await call("/api/course/stories","GET",undefined,"")).json())).toContain("Our design process");
    expect((await call(base+"/portfolios/"+published.id+"/revoke","POST",{expectedVersion:published.version})).status).toBe(200);
    expect((await call(publicPath,"GET",undefined,"")).status).toBe(404);
    expect((await call("/course","GET",undefined,"")).status).toBe(200);
  });

  it("delivers the course kit and protects private submissions and organizer scheduling over HTTP", async () => {
    const call=(pathname:string,method="GET",body?:unknown,cookie=authCookie)=>fetch(baseUrl+pathname,{method,headers:{"content-type":"application/json",cookie},...(body===undefined?{}:{body:JSON.stringify(body)})});
    const dashboard=await (await call("/api/dashboard")).json(),team=dashboard.selectedTeam.id,base=`/api/course/teams/${team}`;
    const login=await call("/api/auth/login","POST",{email:"course-learner@example.com",password:"course-learner-test-password"},"");
    const learner=login.headers.get("set-cookie")!.split(";")[0];
    expect((await call(base+"/schedule","GET",undefined,"")).status).toBe(401);
    expect((await call(base+"/schedule","PUT",{},learner)).status).toBe(403);
    const saved=await call(base+"/schedule","PUT",{dates:["2027-02-16","2027-02-23","2027-03-02","2027-03-09","2027-03-16","2027-03-23","2027-03-30","2027-04-06"],startTime:"18:00",timeZone:"America/New_York",location:"Disposable HTTP test room"});expect(saved.status).toBe(200);
    const calendar=await call(base+"/calendar.ics","GET",undefined,learner);expect(calendar.status).toBe(200);expect(calendar.headers.get("content-type")).toContain("text/calendar");expect((await calendar.text()).match(/BEGIN:VEVENT/g)).toHaveLength(8);
    const evidence={action:"draft",workSummary:"PRIVATE_COURSE_EVIDENCE: normal and empty input were checked.",reflection:"I changed the label after a peer test.",aiUse:"The agent implemented the interaction; I ran the checks.",checkedCriteria:["user"]};
    const draft=await call(base+"/assignments/first-build","PUT",evidence,learner);expect(draft.status).toBe(200);const row=(await draft.json()).submission;
    expect(JSON.stringify(await (await call(base+"/reviews")).json())).not.toContain("PRIVATE_COURSE_EVIDENCE");
    const submitted=await call(base+"/assignments/first-build","PUT",{...evidence,action:"submit",expectedVersion:row.version},learner);expect(submitted.status).toBe(200);const work=(await submitted.json()).submission;
    expect(JSON.stringify(await (await call(base+"/reviews")).json())).toContain("PRIVATE_COURSE_EVIDENCE");
    expect((await call(base+"/reviews","GET",undefined,learner)).status).toBe(403);
    expect((await call(base+"/reviews/"+work.id,"POST",{expectedVersion:work.version,status:"ready",feedback:"The evidence supports this small interaction."})).status).toBe(200);
    expect(JSON.stringify(await (await call(base+"/submissions","GET",undefined,learner)).json())).toContain("The evidence supports");
    expect(JSON.stringify(await (await call("/api/dashboard")).json())).not.toContain("PRIVATE_COURSE_EVIDENCE");
    const handbook=await call("/api/course/handbook","GET",undefined,"");expect(handbook.status).toBe(200);expect(await handbook.text()).toContain("Combine two APIs in one app");
    expect((await call("/api/course/assignments/two-api/brief","GET",undefined,"")).status).toBe(200);expect((await call("/api/course/assignments/unknown/brief","GET",undefined,"")).status).toBe(404);
    const kit=await call("/course-kit/course-kit.zip","GET",undefined,"");expect(kit.status).toBe(200);expect((await kit.arrayBuffer()).byteLength).toBeGreaterThan(10000);
    const starter=await call("/course-kit/api-starter/","GET",undefined,"");expect(starter.headers.get("content-security-policy")).toContain("https://api.open-meteo.com");
    const account=await call("/course","GET",undefined,"");expect(account.headers.get("content-security-policy")).not.toContain("https://api.open-meteo.com");
  });

  it("returns legacy login links to inline account pages and rejects external destinations", async () => {
    for (const [target, destination] of [
      ["/course/community", "/course/community"],
      ["/course#course-account", "/course#course-account"],
      ["https://evil.example", "/#account"],
      ["//evil.example", "/#account"],
    ]) {
      const response = await fetch(baseUrl + "/login?returnTo=" + encodeURIComponent(target), { redirect: "manual" });
      expect(response.status).toBe(302);
      expect(response.headers.get("location")).toBe(destination);
    }
    const join = await fetch(baseUrl + "/login?setupTeam=1&returnTo=%2Fcourse%2Fcommunity", { redirect: "manual" });
    expect(join.headers.get("location")).toBe("/?setupTeam=1&returnTo=%2Fcourse%2Fcommunity");
  });

  it("serves public community pages and feeds without granting anonymous write access", async()=>{
    for(const path of ["/forum","/blog","/api/forum","/api/course/stories"]) {
      expect((await fetch(baseUrl+path)).status).toBe(200);
    }
    for(const path of ["/api/forum","/api/forum/post_example/replies"]) {
      expect((await fetch(baseUrl+path,{method:"POST",headers:{"content-type":"application/json"},body:"{}"})).status).toBe(401);
    }
    expect((await fetch(baseUrl+"/api/forum/manage")).status).toBe(401);
  });
  it("handles malformed input without leaking server details", async () => {
    const malformedCookie = await fetch(`${baseUrl}/api/auth/status`, { headers: { cookie: "collavibe_session=%E0%A4%A" } });
    expect(malformedCookie.status).toBe(200);
    await expect(malformedCookie.json()).resolves.toEqual({ authenticated: false });
    const malformedJson = await fetch(`${baseUrl}/api/auth/login`, { method: "POST", headers: { "content-type": "application/json" }, body: "{broken" });
    expect(malformedJson.status).toBe(400);
    await expect(malformedJson.json()).resolves.toEqual({ error: "Send a valid JSON request." });
    const page = await fetch(baseUrl);
    expect(page.headers.get("content-security-policy")).toContain("frame-ancestors 'none'");
    expect(page.headers.get("x-powered-by")).toBeNull();
    expect((await fetch(`${baseUrl}/api/agent/sync`, { method: "POST" })).status).toBe(410);
    expect((await fetch(`${baseUrl}/mcp`, { method: "OPTIONS", headers: { origin: "https://attacker.example" } })).status).toBe(403);
    const preflight = await fetch(`${baseUrl}/mcp`, { method: "OPTIONS", headers: { origin: baseUrl } });
    expect(preflight.status).toBe(204);
    expect(preflight.headers.get("access-control-allow-origin")).toBe(baseUrl);
  });

  it("updates only the signed-in account name and rejects unauthenticated or broader changes", async () => {
    const patch = (body: unknown, cookie = authCookie, origin?: string) => fetch(`${baseUrl}/api/account/profile`, {
      method: "PATCH", headers: { "content-type": "application/json", cookie, ...(origin ? { origin } : {}) }, body: JSON.stringify(body),
    });
    expect((await patch({ name: "Shani" }, "")).status).toBe(401);
    for (const body of [{ name: " " }, { name: "a" }, { name: "a".repeat(121) }, { name: 42 }, { name: "Shani\nOther" }, { name: "Shani", id: "someone-else" }, { name: "Shani", email: "changed@example.com" }, { name: "Shani", password: "changed-password" }]) {
      expect((await patch(body)).status).toBe(400);
    }
    expect((await patch({ name: "Shani" }, authCookie, "https://attacker.example")).status).toBe(403);
    const before = await (await fetch(`${baseUrl}/api/dashboard`, { headers: { cookie: authCookie } })).json();
    const changed = await patch({ name: "  Shani  " });
    expect(changed.status).toBe(200);
    const { user } = await changed.json();
    expect(user).toEqual({ ...before.user, name: "Shani" });
    const after = await (await fetch(`${baseUrl}/api/dashboard`, { headers: { cookie: authCookie } })).json();
    expect(after.user.name).toBe("Shani");
    expect(after.sessions).toEqual(before.sessions);
    expect(after.features).toEqual(before.features);
    const login = await fetch(`${baseUrl}/api/auth/login`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "owner@example.com", password: "a-secure-test-password" }) });
    expect(login.status).toBe(200);
    expect((await login.json()).user.name).toBe("Shani");
  });

  it("restores shared project state after a server restart", async () => {
    await stopServer();
    launchServer();
    await waitForHealth();
    const state = await (await fetch(`${baseUrl}/api/state`, { headers: { cookie: authCookie } })).json() as { sessions: unknown[] };
    expect(state.sessions).toHaveLength(1);
  });
});
