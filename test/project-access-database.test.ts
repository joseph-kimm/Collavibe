import { PGlite } from '@electric-sql/pglite';
import { readFile } from 'node:fs/promises';
import { beforeAll,afterAll,it,expect } from 'vitest';
const owner='00000000-0000-0000-0000-000000000001',guest='00000000-0000-0000-0000-000000000002',other='00000000-0000-0000-0000-000000000003',team='00000000-0000-0000-0000-000000000004';
let db:PGlite;
beforeAll(async()=>{
 db=new PGlite();
 await db.exec(`create role anon;create role authenticated;create role service_role;create table teams(id uuid primary key,owner_user_id uuid);create table profiles(id uuid primary key);create table team_members(team_id uuid,user_id uuid);create table team_projects(team_id uuid,project_id text,unique(team_id,project_id));create table projects(id text primary key,name text,root text,remote text,latest_git jsonb,created_at timestamptz,updated_at timestamptz);create table features(id text primary key,project_id text,payload jsonb,updated_at timestamptz);create table collaboration_sessions(id text primary key,project_id text,payload jsonb,updated_at timestamptz);insert into profiles values('${owner}'),('${guest}'),('${other}');insert into teams values('${team}','${owner}');insert into team_members values('${team}','${owner}');insert into projects(id,updated_at) values('shared',now()),('private',now());insert into team_projects values('${team}','shared'),('${team}','private');`);
 const agent=await readFile('supabase/migrations/20261018001000_agent_access.sql','utf8');
 await db.exec(agent.slice(agent.indexOf('create or replace function public.commit_agent_work('),agent.indexOf('revoke all on function public.consume_request_limit')).replaceAll("'40001'","'PT409'"));
 for(const file of ['20261018005000_workspace_lifecycle.sql','20261102001000_collaboration_records.sql','20261102002000_course_delivery.sql','20261205001000_project_access.sql'])await db.exec(await readFile('supabase/migrations/'+file,'utf8'));
},20000);
afterAll(async()=>{await db?.close();});
const invite=(hash:string,extra='')=>db.exec(`insert into project_invites(team_id,project_id,created_by,token_hash,expires_at${extra?',revoked_at':''}) values('${team}','shared','${owner}','${hash}',now()+interval '7 days'${extra?',now()':''})`);
const join=(hash:string,actor=guest)=>db.query('select accept_project_invite($1::uuid,$2)',[actor,hash]);
const access=(pid:string|null,actor=guest)=>db.query<{allowed:boolean}>('select can_access_project($1::uuid,$2::uuid,$3) as allowed',[actor,team,pid]);
it('single-use invitations grant only one project without revealing a team join code or adding membership',async()=>{
 await invite('valid');await join('valid');await join('valid');
 expect((await access('shared')).rows[0].allowed).toBe(true);expect((await access('private')).rows[0].allowed).toBe(false);expect((await access(null)).rows[0].allowed).toBe(false);
 expect((await db.query('select * from team_members where user_id=$1',[guest])).rows).toHaveLength(0);
 await expect(join('valid',other)).rejects.toMatchObject({code:'42501'});
});
it('rejects invalid, revoked and expired invitations',async()=>{
 await expect(join('missing')).rejects.toMatchObject({code:'42501'});await invite('revoked','yes');await expect(join('revoked')).rejects.toMatchObject({code:'42501'});
 await invite('expired');await db.exec("update project_invites set expires_at=now()-interval '1 day' where token_hash='expired'");await expect(join('expired')).rejects.toMatchObject({code:'42501'});
});
it('enforces project scope at website, collaboration and MCP atomic write gates',async()=>{
 const feature=(pid:string)=>({id:'f-'+pid,projectId:pid,updatedAt:new Date().toISOString()});
 const write=(pid:string)=>db.query('select mutate_workspace($1::uuid,$2::uuid,$3,$4,$5::jsonb,null)',[team,guest,pid,'feature',JSON.stringify(feature(pid))]);
 await write('shared');await expect(write('private')).rejects.toMatchObject({code:'42501'});
 await expect(db.query("select mutate_workspace($1::uuid,$2::uuid,'shared','project','{}'::jsonb,null)",[team,guest])).rejects.toMatchObject({code:'42501'});
 const record=(pid:string|null)=>({id:'r-'+pid,teamId:team,projectId:pid,kind:pid?'ticket':'course_settings',authorId:guest,version:1,payload:{},createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()});
 const save=(pid:string|null)=>db.query('select save_collaboration_record($1::uuid,$2::jsonb,null)',[guest,JSON.stringify(record(pid))]);
 await save('shared');await expect(save('private')).rejects.toMatchObject({code:'42501'});await expect(save(null)).rejects.toMatchObject({code:'42501'});
 await expect(db.query("select commit_agent_work($1::uuid,$2::uuid,'{\"id\":\"private\"}'::jsonb,'{}'::jsonb,null,null,null,null)",[team,guest])).rejects.toMatchObject({code:'42501'});
});
it('removing a guest revokes access and prevents replaying an accepted invitation',async()=>{
 await db.exec(`delete from project_members where user_id='${guest}'`);expect((await access('shared')).rows[0].allowed).toBe(false);await expect(join('valid')).rejects.toMatchObject({code:'42501'});
 expect((await access('private',owner)).rows[0].allowed).toBe(true);
});
it('browser database roles cannot query invitations or call privileged invitation functions',async()=>{
 await db.exec('set role authenticated');await expect(db.query('select * from project_invites')).rejects.toMatchObject({code:'42501'});await expect(join('valid')).rejects.toMatchObject({code:'42501'});await db.exec('reset role');
});
