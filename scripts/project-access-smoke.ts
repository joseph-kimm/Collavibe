// Disposable identities, isolated team and two repositories. No GitHub writes.
import {randomUUID} from 'node:crypto';
import {writeFile} from 'node:fs/promises';
import {getSupabaseAdmin as admin} from '../src/supabase.js';
import {Client} from '@modelcontextprotocol/sdk/client/index.js';
import {StreamableHTTPClientTransport} from '@modelcontextprotocol/sdk/client/streamableHttp.js';
const db=admin(),base=process.env.COLLAVIBE_SMOKE_URL||'http://127.0.0.1:4442';
if(!['localhost','127.0.0.1'].includes(new URL(base).hostname))throw new Error('Loopback only');
const run=randomUUID().slice(0,8),accounts:any[]=[],projects:any[]=[];let team:any;let retained=false;let client:Client|undefined;
const assert=(v:unknown,m:string)=>{if(!v)throw new Error(m);};
const req=(who:any,path:string,method='GET',body?:unknown)=>fetch(base+path,{method,headers:{cookie:who?.cookie||'','content-type':'application/json'},body:body===undefined?undefined:JSON.stringify(body)});
async function json(r:Response){const b=await r.json();if(!r.ok)throw new Error(`HTTP ${r.status}: ${b.error}`);return b;}
try{
 for(const label of ['owner','guest','outsider']){const email=`collavibe-project-qa-${run}-${label}@example.com`,password='QA-'+randomUUID();const u=await db.auth.admin.createUser({email,password,email_confirm:true,user_metadata:{name:'Project QA '+label}});if(u.error)throw u.error;const r=await req(null,'/api/auth/login','POST',{email,password});const b=await json(r);accounts.push({id:u.data.user.id,email,password,name:b.user.name,cookie:r.headers.get('set-cookie')!.split(';')[0]});}
 const [owner,guest,outsider]=accounts;
 team=(await json(await req(owner,'/api/teams','POST',{name:'Project access QA '+run}))).team;
 for(const name of ['Shared','Private'])projects.push((await json(await req(owner,`/api/teams/${team.id}/projects`,'POST',{name:name+' test project',repositoryUrl:`https://github.com/collavibe-qa/${run}-${name.toLowerCase()}`}))).project);
 const [shared,privateProject]=projects,root=`/api/teams/${team.id}/projects/${shared.id}`,secretRoot=`/api/teams/${team.id}/projects/${privateProject.id}`;
 const invitation=await json(await req(owner,root+'/invites','POST',{}));
 await json(await req(guest,'/api/projects/join','POST',{token:invitation.token}));
 const dashboard=await json(await req(guest,'/api/dashboard'));
 assert(dashboard.projects.length===1&&dashboard.projects[0].id===shared.id,'Guest dashboard leaked another project');
 assert(dashboard.selectedTeam.access==='project'&&!dashboard.selectedTeam.joinCode,'Guest received team invite code');
 assert((await req(guest,`/api/teams/${team.id}/members`)).status===403,'Guest can read team directory');
 assert((await req(guest,`/api/course/teams/${team.id}/submissions`)).status===403,'Guest can read course records');
 assert((await req(guest,secretRoot+'/sharing')).status===404,'Guest sees private project');
 assert((await req(guest,secretRoot+'/tickets')).status===404,'Guest sees private tickets');
 assert((await req(guest,root+'/invites','POST',{})).status===403,'Guest can invite more users');
 assert((await req(outsider,'/api/projects/join','POST',{token:invitation.token})).status===400,'Invite reused by outsider');
 const ticket=await json(await req(guest,root+'/tickets','POST',{title:'Test the guest contribution',description:'Disposable access verification',assigneeId:guest.id,priority:'normal',status:'planned'}));assert(ticket.ticket,'Guest ticket not saved');
 const people=await json(await req(guest,root+'/people'));assert(people.members.some((m:any)=>m.userId===guest.id),'Project directory excludes guest');assert(!JSON.stringify(people).includes('@example.com'),'Directory exposes emails');
 const key=await json(await req(guest,`/api/teams/${team.id}/agent-connections`,'POST',{label:'Project guest QA',days:1}));
 client=new Client({name:'project-guest-qa',version:'1.0.0'});await client.connect(new StreamableHTTPClientTransport(new URL(base+'/mcp'),{requestInit:{headers:{authorization:'Bearer '+key.token}}}));
 const call=async(name:string,args:any)=>{const r:any=await client!.callTool({name,arguments:args});if(r.isError)throw new Error(JSON.stringify(r.content));return r.structuredContent||JSON.parse(r.content[0].text);};
 const git={branch:'main',head:'a'.repeat(40),dirty:false,workingFiles:[],branches:[],recentCommits:[],trackedFiles:['README.md']};
 const context=await call('get_project_context',{});assert(!JSON.stringify(context).includes(privateProject.id),'MCP context leaked private project');
 const started=await call('start_collaboration_session',{project:{key:shared.root,name:shared.name,git},intent:'Verify project guest MCP collaboration'});
 const sid=started.started.session.id;
 await call('choose_work_item',{sessionId:sid,newFeature:{title:'Project guest workflow',description:'Disposable real MCP verification',checklist:['Save handoff']}});
 await call('sync_collaboration_session',{sessionId:sid,summary:'Verified a project-only guest can create and sync a work session.',workCompleted:['Created a ticket and an MCP handoff'],decisions:['Keep guest scope limited to one project'],blockers:[],nextSteps:[],changedFiles:[],endGit:git,commitRange:{baseHead:git.head,head:git.head,commits:[]},featureStatus:'review'});
 const after=await json(await req(owner,'/api/dashboard?teamId='+team.id));assert(after.sessions.some((s:any)=>s.id===sid&&s.userId===guest.id&&s.status==='synced'),'Owner cannot see guest handoff');
 const invalid:any=await client.callTool({name:'start_collaboration_session',arguments:{project:{key:privateProject.root,name:privateProject.name,git},intent:'Attempt denied access'}});assert(invalid.isError,'Guest can start a session in private project');
 const revoked=await json(await req(owner,root+'/invites','POST',{}));await json(await req(owner,root+'/invites/'+revoked.id,'DELETE'));assert((await req(outsider,'/api/projects/join','POST',{token:revoked.token})).status===400,'Revoked invite usable');
 // Retain only when explicitly requested for browser QA, with owner-only local credentials.
 if(process.env.COLLAVIBE_KEEP_QA==='1'){await writeFile('/tmp/collavibe-project-access-qa.json',JSON.stringify({run,accounts,team,projects,sid}),{mode:0o600});retained=true;console.log('PASS: project isolation, invitations, tickets, real MCP start/choose/sync, owner-visible guest handoff. Fixture retained for browser QA.');process.exitCode=0;}
 else {
 await json(await req(owner,root+'/guests/'+guest.id,'DELETE'));assert((await json(await req(guest,'/api/dashboard'))).projects.length===0,'Removed guest retains access');const blocked:any=await client.callTool({name:'get_project_context',arguments:{}}).catch(()=>({isError:true}));assert(blocked.isError,'Removed guest retains MCP access');console.log('PASS: project isolation, one-use/revoked invitations, tickets, real MCP start/choose/sync, owner-visible handoff, immediate removal.');
 }
}finally{
 await client?.close();
 if(!retained){
 if(team){await db.from('collaboration_records').delete().eq('team_id',team.id);await db.from('project_invites').delete().eq('team_id',team.id);await db.from('teams').delete().eq('id',team.id);}
 for(const p of projects)await db.from('projects').delete().eq('id',p.id);
 for(const a of accounts)await db.auth.admin.deleteUser(a.id);
 }
}
