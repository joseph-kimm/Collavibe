# Collavibe

Collavibe is an agent-agnostic MCP server for collaborative coding. It gives an AI coding agent shared project context at the start of a chat and turns the end of that chat into a structured team handoff.

Hosted workspace: **https://collavibe.vercel.app**

Version 0.10 adds the complete [Vibecode 101 course](https://collavibe.vercel.app/course): eight detailed two-hour sessions, home preparation, six assignment briefs, a runnable two-API starter and database labs, private submissions, human organizer feedback, and cohort calendars. It also includes learning journals and replies, assignable tickets with human-reviewed suggestions, consent-based speaker-labeled meeting transcription, and reviewed public portfolios. The December 2026 teaching edition follows one solo portfolio, three rotating small-group apps and a final team app, with Collavibe introduced in Session 3. See [course delivery](docs/COLLABORATION_AND_COURSE.md), [course design and release checks](docs/COURSE_DESIGN_AND_RELEASE_2026-11-02.md), and [workspace usage](docs/WORKSPACE.md).

The agent does the language work. Collavibe provides the durable coordination layer:

1. Let the coding agent inspect the current Git repository and load prior teammate sessions.
2. Offer the user concrete features or branches to continue.
3. Record the chosen feature and its completion checklist before code changes begin.
4. Accept an agent-authored session summary at the end of the chat.
5. Record the sanitized Git snapshot and changed files attested by the coding agent.
6. Publish the result to a readable project map.

Collavibe never commits, pushes, or edits project source code.

## Team onboarding

The hosted workspace includes Supabase-backed account and team onboarding:

1. Sign up with a name, email, and password.
2. Create a named team or join an existing team using its eight-character invite code.
3. Add a repository, plan its features, and open **Connect agent** for the hosted MCP URL and prepared start/sync prompts.
4. Add the MCP URL to your agent, complete browser sign-in, and choose a team. Each session appears in that team's workspace.

Supabase Auth stores account credentials, browser sessions use `HttpOnly`, `SameSite=Strict` cookies, and team/project state lives in Postgres with row-level security enabled. The browser never receives the backend secret key. Invite codes only let people join a team. MCP access uses browser OAuth or personal, revocable keys.

## Current MCP surface

| Capability | MCP primitive | Purpose |
| --- | --- | --- |
| `get_project_context` | Tool | Load hosted team, project, feature, and session context for the authenticated connection's team. |
| `start_collaboration_session` | Tool | Record the agent-supplied starting Git state and generate work choices. |
| `choose_work_item` | Tool | Claim an existing feature or define a new one with a checklist. |
| `get_sync_template` | Tool | Tell the agent exactly what to summarize from the chat. |
| `sync_collaboration_session` | Tool | Save the summary and agent-attested final Git changes. |
| `get_collaboration_plan` | Tool | Read intended work and pending suggestions. |
| `propose_project_tickets` | Tool | Propose unassigned tasks for human review. |
| `get_brainstorm_context` | Tool | Read a saved team meeting and reviewed speaker attribution. |
| `save_brainstorm_summary` | Tool | Save an agent-authored summary draft for review. |
| `start` | Prompt | Client-visible start workflow; appears as a slash command in clients that support MCP prompts. |
| `sync` | Prompt | Client-visible end-of-session workflow. |

## Connect an agent

The production Streamable HTTP endpoint is:

```text
https://collavibe.vercel.app/mcp
```

No Collavibe process needs to run on the developer's laptop. Add that URL to an MCP-compatible client, complete browser sign-in, choose a team, and ask the agent to start a Collavibe session. The agent uses its normal repository tools to create the sanitized Git snapshot that the hosted MCP stores.

This repository includes a project-scoped `.mcp.json` already pointed at the production endpoint. See [client integration](docs/INTEGRATION.md) for Codex, Claude Code, and generic clients.

## Local development

```bash
npm install
npm run start
```

The development Streamable HTTP endpoint is `http://localhost:4317/mcp`. The original local stdio implementation remains available for development and compatibility testing:

```bash
npm run mcp
```

Run all contract and workflow tests with:

```bash
npm run check
```

State is stored at `.collavibe/state.json` by default and is not committed. Set `COLLAVIBE_DATA_PATH` to use a central or test-specific location.

To run the hosted dashboard backend locally, copy `.env.example` to `.env.local`, add the Supabase values, and start it with:

```bash
COLLAVIBE_PUBLIC_URL=http://127.0.0.1:4317 node --env-file=.env.local --import tsx server/http.ts
```

The local HTTP server binds to `127.0.0.1` by default. Set `HOST` deliberately when testing from another machine.

Open `http://localhost:4317/` to sign in, create or join a team, and use the workspace. See [workspace features and limits](docs/WORKSPACE.md), [client integration](docs/INTEGRATION.md), [architecture](docs/ARCHITECTURE.md), and [testing](docs/TESTING.md).

You can inspect the interface without an account from **View a sample workspace**, or `/?demo=1`. Sample records are fictional, read-only, and never stored in the database.

## Important boundary

The hosted service cannot independently read a developer's laptop. The conversation summary and Git snapshot are supplied by the coding agent, and the website labels remote repository evidence as **agent-attested**. The local development transport can still compute an independently observed local Git delta. Those two evidence levels are deliberately not presented as equivalent.

This is a testable beta with account-bound OAuth, revocable agent keys, database-backed rate limits, and transactional session updates. It has not undergone an independent security audit or sustained load test. Account recovery email delivery and GitHub webhook verification remain further work. See [agent access](docs/ACCESS.md) for the trust model, migration steps, and remaining limits.
