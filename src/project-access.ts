import { randomBytes, createHash } from 'node:crypto';
import { getSupabaseAdmin as db, throwSupabaseError as check } from './supabase.js';
import { WorkspaceError } from './workspace-model.js';

export async function projectAccess(userId:string,teamId:string) {
 const team=await db().from('teams').select('id,name,owner_user_id').eq('id',teamId).maybeSingle();check(team.error);
 const membership=await db().from('team_members').select('user_id').eq('team_id',teamId).eq('user_id',userId).maybeSingle();check(membership.error);
 const full=!!membership.data;
 const links=full?await db().from('team_projects').select('project_id').eq('team_id',teamId):await db().from('project_members').select('project_id').eq('team_id',teamId).eq('user_id',userId);check(links.error);
 if(!team.data||(!full&&!links.data?.length))throw new WorkspaceError('You do not have access to this workspace.',403);
 return {...team.data,full,projectIds:(links.data||[]).map(r=>r.project_id as string)};
}
export async function requireProjectAccess(userId:string,teamId:string,projectId:string){
 const access=await projectAccess(userId,teamId);
 if(!access.projectIds.includes(projectId))throw new WorkspaceError('Project not found or access removed.',404);
 return access;
}
async function requireOwner(userId:string,teamId:string,projectId:string){const a=await requireProjectAccess(userId,teamId,projectId);if(!a.full||a.owner_user_id!==userId)throw new WorkspaceError('Only the team owner can manage project invitations.',403);}
export async function projectPeople(userId:string,teamId:string,projectId:string){
 await requireProjectAccess(userId,teamId,projectId);
 const [full,guests]=await Promise.all([db().from('team_members').select('user_id,role').eq('team_id',teamId),db().from('project_members').select('user_id').eq('team_id',teamId).eq('project_id',projectId)]);check(full.error);check(guests.error);
 const ids=[...new Set([...(full.data||[]),...(guests.data||[])].map(r=>r.user_id))];
 const profiles=ids.length?await db().from('profiles').select('id,name').in('id',ids):{data:[],error:null};check(profiles.error);
 return (profiles.data||[]).map(p=>({userId:p.id,name:p.name,role:full.data?.find(r=>r.user_id===p.id)?.role||'project guest'}));
}
export async function createProjectInvite(userId:string,teamId:string,projectId:string){
 await requireOwner(userId,teamId,projectId);
 const token=randomBytes(24).toString('base64url'),expiresAt=new Date(Date.now()+7*86400000).toISOString();
 const r=await db().from('project_invites').insert({team_id:teamId,project_id:projectId,created_by:userId,token_hash:createHash('sha256').update(token).digest('hex'),expires_at:expiresAt}).select('id,expires_at').single();check(r.error);
 return {id:r.data!.id,token,expiresAt};
}
export async function previewProjectInvite(userId:string,token:string){
 if(!/^[A-Za-z0-9_-]{32}$/.test(token))throw new WorkspaceError('This project invitation is invalid.',400);
 const found=await db().from('project_invites').select('team_id,project_id,expires_at,consumed_by,revoked_at').eq('token_hash',createHash('sha256').update(token).digest('hex')).maybeSingle();check(found.error);
 const invite=found.data;
 if(!invite||invite.revoked_at||Date.parse(invite.expires_at)<=Date.now()||(invite.consumed_by&&invite.consumed_by!==userId))throw new WorkspaceError('This invitation expired, was used, or was revoked.',400);
 const project=await db().from('projects').select('name,archived_at').eq('id',invite.project_id).single();check(project.error);
 if(project.data?.archived_at)throw new WorkspaceError('This project is archived.',400);
 return {projectName:project.data!.name,expiresAt:invite.expires_at};
}
export async function joinProject(userId:string,token:string){
 if(!/^[A-Za-z0-9_-]{32}$/.test(token))throw new WorkspaceError('This project invitation is invalid.',400);
 const r=await db().rpc('accept_project_invite',{actor:userId,secret_hash:createHash('sha256').update(token).digest('hex')});
 if(r.error)throw new WorkspaceError(r.error.message,400);return r.data as {teamId:string;projectId:string};
}
export async function projectSharing(userId:string,teamId:string,projectId:string){
 const access=await requireProjectAccess(userId,teamId,projectId),owner=access.full&&access.owner_user_id===userId;
 const members=await projectPeople(userId,teamId,projectId);
 const invites=owner?await db().from('project_invites').select('id,expires_at,consumed_at,revoked_at').eq('team_id',teamId).eq('project_id',projectId).order('expires_at',{ascending:false}):{data:[],error:null};check(invites.error);
 return {members,owner,invites:invites.data||[]};
}
export async function revokeProjectInvite(userId:string,teamId:string,projectId:string,id:string){await requireOwner(userId,teamId,projectId);check((await db().from('project_invites').update({revoked_at:new Date().toISOString()}).eq('id',id).eq('team_id',teamId).eq('project_id',projectId)).error);}
export async function removeProjectGuest(userId:string,teamId:string,projectId:string,target:string){await requireOwner(userId,teamId,projectId);check((await db().from('project_members').delete().eq('team_id',teamId).eq('project_id',projectId).eq('user_id',target)).error);}
