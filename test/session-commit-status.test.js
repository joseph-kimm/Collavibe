import { describe, expect, it } from 'vitest';
import { sessionCommitSummary } from '../public/commit-evidence.js';
import { renderSessionEvidence } from '../public/session-evidence.js';
import { buildProjectMap } from '../public/project-map.js';
import { projectTree, flattenTree } from '../public/tree-layout.js';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { createHostedCollavibeMcpServer } from '../server/hosted-mcp.ts';

const base = 'a'.repeat(40);
const head = 'b'.repeat(40);
const commit = { hash: head, shortHash: head.slice(0,7), author: 'Teammate', subject: 'Theme update' };
const session = (verified) => ({ id:'s', projectId:'p', participant:'Teammate', status:'synced', startedAt:'2026-12-04T22:55:00Z', syncedAt:'2026-12-04T23:05:02Z', sync:{ verified } });
const incomplete = { source:'agent_attested', commitEvidence:'recent_context_only', startHead:base, endHead:base, commits:[], unverifiedRecentCommits:[commit], workingFiles:['theme.css','course.css'], changedFiles:['theme.css','course.css'] };

describe('session commit reporting states', () => {
  it('requires an explicit range from new hosted MCP sync calls', async () => {
    const [a,b]=InMemoryTransport.createLinkedPair();
    const client=new Client({name:'commit-contract',version:'1'});
    const server=createHostedCollavibeMcpServer({userId:'test',teamId:'test',tokenId:'test',name:'Test'});
    try {
      await Promise.all([client.connect(a),server.connect(b)]);
      const tool=(await client.listTools()).tools.find(t=>t.name==='sync_collaboration_session');
      expect(tool.inputSchema.required).toContain('commitRange');
    } finally { await client.close(); await server.close(); }
  });
  it('distinguishes unsynced, missing range, confirmed zero, and recorded commits', () => {
    expect(sessionCommitSummary({status:'active'})).toMatchObject({count:null,label:'Not synced yet'});
    expect(sessionCommitSummary(session(incomplete))).toMatchObject({count:null,label:'Commits not reported',uncommitted:2});
    expect(sessionCommitSummary(session({...incomplete,commitEvidence:'explicit_range',workingFiles:[]}))).toMatchObject({count:0,label:'0 commits recorded'});
    expect(sessionCommitSummary(session({...incomplete,commitEvidence:'explicit_range',commits:[commit]}))).toMatchObject({count:1,uncommitted:2});
    expect(sessionCommitSummary(session({...incomplete,source:'local_git',commits:[commit]})).count).toBe(1);
  });
  it('does not convert historical hosted recent logs to a confirmed count', () => {
    expect(sessionCommitSummary(session({...incomplete,commitEvidence:undefined,commits:[commit]})).count).toBeNull();
  });
  it('renders unknown counts and uncommitted files in both tree groupings', () => {
    const s = session(incomplete);
    const model=buildProjectMap({projectId:'p',features:[],sessions:[s]});
    expect(model.summary.commits).toBe(0); // Repository context never inflates the total.
    for(const grouping of ['people','features']) {
      const node=flattenTree(projectTree(model,{id:'p',name:'Project'},grouping)).find(n=>n.kind==='session');
      expect(node.meta).toBe('Commits not reported · 2 uncommitted');
      expect(node.meta).not.toContain('0 commits');
    }
  });
  it('explains saved snapshot timing without claiming the later commit belongs to it', () => {
    const s=session(incomplete);
    const html=renderSessionEvidence(s.sync,{session:s,project:{remote:'https://github.com/team/project'}});
    expect(html).toContain('Commits not reported');
    expect(html).toContain('2 uncommitted files at sync');
    expect(html).toContain('datetime="2026-12-04T23:05:02Z"');
    expect(html).toContain('Commits made after this handoff are not included automatically');
    expect(html).toContain('Recent repository commits');
    expect(html).not.toContain('0 commits recorded');
  });
});
