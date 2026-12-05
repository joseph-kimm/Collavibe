begin;
create table public.project_members(
 team_id uuid not null references public.teams(id) on delete cascade,
 project_id text not null references public.projects(id) on delete cascade,
 user_id uuid not null references public.profiles(id) on delete cascade,
 joined_at timestamptz not null default now(),primary key(team_id,project_id,user_id),
 foreign key(team_id,project_id) references public.team_projects(team_id,project_id) on delete cascade
);
create index project_members_user on public.project_members(user_id,team_id);
create table public.project_invites(
 id uuid primary key default gen_random_uuid(),team_id uuid not null,project_id text not null,
 created_by uuid not null references public.profiles(id),token_hash text unique not null,
 expires_at timestamptz not null,consumed_at timestamptz,consumed_by uuid references public.profiles(id),revoked_at timestamptz,
 foreign key(team_id,project_id) references public.team_projects(team_id,project_id) on delete cascade
);
alter table public.project_members enable row level security;
alter table public.project_invites enable row level security;
revoke all on public.project_members, public.project_invites from public,anon,authenticated;
grant all on public.project_members, public.project_invites to service_role;
create function public.can_access_project(actor uuid,tid uuid,pid text) returns boolean language sql stable set search_path=public as $$
 select exists(select 1 from team_members where team_id=tid and user_id=actor)
 or exists(select 1 from project_members where team_id=tid and project_id=pid and user_id=actor);
$$;
revoke all on function public.can_access_project(uuid,uuid,text) from public,anon,authenticated;
grant execute on function public.can_access_project(uuid,uuid,text) to service_role;
create function public.accept_project_invite(actor uuid,secret_hash text) returns jsonb language plpgsql set search_path=public as $$
declare invite public.project_invites;
begin
 select * into invite from project_invites where token_hash=secret_hash for update;
 if not found or invite.revoked_at is not null or invite.expires_at<=now() then raise exception 'This invitation expired or was revoked.' using errcode='42501';end if;
 if invite.consumed_at is not null then
  if invite.consumed_by<>actor or not exists(select 1 from project_members where team_id=invite.team_id and project_id=invite.project_id and user_id=actor) then raise exception 'This invitation has already been used.' using errcode='42501';end if;
 else
  if not exists(select 1 from teams where id=invite.team_id and owner_user_id=invite.created_by) then raise exception 'This invitation is no longer valid.' using errcode='42501';end if;
  if exists(select 1 from projects where id=invite.project_id and archived_at is not null) then raise exception 'This project is archived.' using errcode='42501';end if;
  insert into project_members(team_id,project_id,user_id) values(invite.team_id,invite.project_id,actor) on conflict do nothing;
  update project_invites set consumed_at=now(),consumed_by=actor where id=invite.id;
 end if;
 return jsonb_build_object('teamId',invite.team_id,'projectId',invite.project_id);
end;$$;
revoke all on function public.accept_project_invite(uuid,text) from public,anon,authenticated;
grant execute on function public.accept_project_invite(uuid,text) to service_role;
-- Extend each service-only atomic write gate, preserving ownership and revision checks.
do $migration$
declare signature text; original text; updated text;
begin
 foreach signature in array array['public.mutate_workspace(uuid,uuid,text,text,jsonb,text)','public.commit_agent_work(uuid,uuid,jsonb,jsonb,jsonb,jsonb,text,text)'] loop
  select pg_get_functiondef(signature::regprocedure) into original;
  updated:=replace(original,'if not exists(select 1 from public.team_members where team_id=target_team and user_id=actor) then','if not public.can_access_project(actor,target_team,pid) then');
  if updated=original then raise exception 'Expected membership gate missing in %',signature;end if;
  execute updated;
 end loop;
 select pg_get_functiondef('public.save_collaboration_record(uuid,jsonb,integer)'::regprocedure) into original;
 updated:=replace(original,'member := exists(select 1 from public.team_members where team_id=tid and user_id=actor_id);','member := public.can_access_project(actor_id,tid,pid);');
 if updated=original then raise exception 'Expected collaboration gate missing';end if;execute updated;
end;$migration$;
commit;
