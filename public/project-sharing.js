// Project invitations are separate from team membership and GitHub permissions.
export function mountProjectSharing({ button, dialog, api, copy, escapeHtml: e, getContext, reload, toast }) {
  let context;
  const body = dialog.querySelector('[data-sharing-body]');
  const endpoint = () => `/api/teams/${context.teamId}/projects/${context.projectId}`;
  async function refresh() {
    const expected = context;
    const result = await api(endpoint() + '/sharing');
    if(context !== expected || !dialog.open) return;
    body.innerHTML = `<p>People invited here can work on <strong>${e(context.name)}</strong>. They cannot see the team's other projects. GitHub repository access is managed separately.</p><h3>People with access</h3><div class="sharing-people">${result.members.map(m => `<div class="sharing-row"><div><strong>${e(m.name)}</strong><span>${m.role === 'project guest' ? 'This project only' : m.role === 'owner' ? 'Team owner' : 'Team member'}</span></div>${result.owner && m.role === 'project guest' ? `<button class="button compact" data-remove-guest="${e(m.userId)}" type="button">Remove</button>` : ''}</div>`).join('')}</div>${result.owner ? `<h3>Invite to this project</h3><p>Each link can be used by one person and expires after seven days.</p><button class="button primary" data-create-invite type="button">Create invitation link</button><div data-issued-invite hidden><label>Invitation link<input readonly aria-label="Project invitation link"/></label><button class="button" data-copy-invite type="button">Copy link</button><p class="subtle">Copy this link before closing. You can revoke it below.</p></div><h3>Invitation history</h3>${result.invites.map(i => {const active = !i.consumed_at && !i.revoked_at && Date.parse(i.expires_at)>Date.now();return `<div class="sharing-row"><span>${i.revoked_at ? 'Revoked' : i.consumed_at ? 'Accepted' : active ? 'Available' : 'Expired'} · expires ${e(new Date(i.expires_at).toLocaleDateString())}</span>${active ? `<button class="button compact" data-revoke-invite="${e(i.id)}" type="button">Revoke</button>` : ''}</div>`;}).join('') || '<p class="subtle">No invitations created yet.</p>'}` : '<p class="subtle">Ask the team owner to invite someone to this project.</p>'}`;
  }
  button.addEventListener('click', async () => {
    context = getContext(); if (!context) return;
    body.textContent = 'Loading project access…'; dialog.showModal();
    try { await refresh(); } catch(error) { body.textContent = error.message; }
  });
  body.addEventListener('click', async event => {
    const target = event.target.closest('button'); if (!target) return;
    target.disabled = true;
    try {
      if (target.hasAttribute('data-create-invite')) {
        const result = await api(endpoint() + '/invites', {method:'POST',body:'{}'});
        await refresh();
        const url = new URL('/',location.origin); url.searchParams.set('projectInvite',result.token);
        body.querySelector('[data-issued-invite]').hidden = false;
        body.querySelector('[data-issued-invite] input').value = url.href;
      } else if (target.hasAttribute('data-copy-invite')) await copy(body.querySelector('[data-issued-invite] input').value);
      else if (target.dataset.revokeInvite) { await api(endpoint()+'/invites/'+target.dataset.revokeInvite,{method:'DELETE'}); await refresh();toast('Invitation revoked.'); }
      else if (target.dataset.removeGuest) {
        if (!confirm('Remove this person’s access to this project? Their saved contributions will remain.')) return;
        await api(endpoint()+'/guests/'+target.dataset.removeGuest,{method:'DELETE'}); await refresh(); await reload();toast('Project access removed.');
      }
    } catch(error) { toast(error.message,true); }
    finally { target.disabled = false; }
  });
  dialog.addEventListener('close',()=>{body.replaceChildren();context=null;});
}
