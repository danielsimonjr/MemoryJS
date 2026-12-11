import { describe, it, expect, beforeAll, afterAll, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import {
  GovernanceError,
  type GovernancePolicy,
  type GovernanceWriteContext,
} from '../../../src/features/GovernanceManager.js';
import type { Entity } from '../../../src/types/index.js';

// The agent-side managers that ManagerContext builds write through the governed write gate: a deny policy refuses
// their writes, an allow policy lets them through, and every allowed write leaves an audit entry with its actor.
describe('agent-side managers obey the governance policy', () => {
  let tmpDir: string;
  let counter = 0;
  let savedFlag: string | undefined;
  const contexts: ManagerContext[] = [];
  const fresh = (): ManagerContext => {
    const ctx = new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));
    contexts.push(ctx);
    return ctx;
  };

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-agent-gov-'));
  });
  afterAll(async () => {
    for (const ctx of contexts) await ctx.close();
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 25 });
  });
  beforeEach(() => {
    savedFlag = process.env.MEMORY_GOVERNANCE_ENABLED;
    process.env.MEMORY_GOVERNANCE_ENABLED = 'true';
  });
  afterEach(() => {
    if (savedFlag === undefined) delete process.env.MEMORY_GOVERNANCE_ENABLED;
    else process.env.MEMORY_GOVERNANCE_ENABLED = savedFlag;
  });

  /** A policy that denies one operation and records the context of every check. */
  function policy(deny: 'create' | 'update' | 'delete' | 'none', seen: GovernanceWriteContext[] = []): GovernancePolicy {
    return {
      canCreate: (_e, c) => { seen.push(c ?? {}); return deny !== 'create'; },
      canUpdate: (_e, _u, c) => { seen.push(c ?? {}); return deny !== 'update'; },
      canDelete: (_e, c) => { seen.push(c ?? {}); return deny !== 'delete'; },
    };
  }

  async function names(ctx: ManagerContext): Promise<string[]> {
    return (await ctx.storage.loadGraph()).entities.map(e => e.name);
  }

  const creates: Array<[string, (ctx: ManagerContext) => Promise<unknown>]> = [
    ['WorkingMemoryManager.createWorkingMemory', ctx => ctx.agentMemory().workingMemory.createWorkingMemory('s1', 'the user likes tea', { agentId: 'agent-a' })],
    ['SessionManager.startSession', ctx => ctx.agentMemory().sessionManager.startSession({ agentId: 'agent-a' })],
    ['EpisodicMemoryManager.createEpisode', ctx => ctx.agentMemory().episodicMemory.createEpisode('an event happened', { agentId: 'agent-a' } as never)],
    ['MultiAgentMemoryManager.registerAgent', ctx => ctx.agentMemory().multiAgentManager.registerAgent('agent-a', { name: 'A' } as never)],
    ['ArtifactManager.createArtifact', ctx => ctx.artifactManager.createArtifact({ content: 'x = 1', toolName: 'tool', artifactType: 'code' } as never)],
    ['DecisionManager.propose', ctx => ctx.decisionManager.propose({ context: 'ctx', decision: 'do it', rationale: 'why', alternatives: [], consequences: [] } as never)],
    ['HeuristicManager.add', ctx => ctx.heuristicManager.add({ condition: 'if rain', action: 'take umbrella' })],
    ['PlanManager.createPlan', ctx => ctx.plan.createPlan('ship the release')],
    ['ProspectiveMemoryManager.scheduleAt', ctx => ctx.prospectiveMemory.scheduleAt('remind me', new Date(Date.now() + 3_600_000))],
  ];

  it.each(creates)('%s: a deny-create policy refuses the write and stores nothing', async (_label, run) => {
    const ctx = fresh();
    ctx.governanceManager.setPolicy(policy('create'));
    await expect(run(ctx)).rejects.toBeInstanceOf(GovernanceError);
    expect(await names(ctx)).toEqual([]);
  });

  it.each(creates)('%s: an allow policy stores the write and audits it', async (_label, run) => {
    const ctx = fresh();
    ctx.governanceManager.setPolicy(policy('none'));
    await run(ctx);
    expect((await names(ctx)).length).toBeGreaterThan(0);
    await new Promise(resolve => setTimeout(resolve, 20));
    const entries = await ctx.governanceManager.auditLog.query({});
    expect(entries.some(entry => entry.operation === 'create')).toBe(true);
  });

  it.each(creates)('%s: without governance the write is unchanged', async (_label, run) => {
    delete process.env.MEMORY_GOVERNANCE_ENABLED;
    const ctx = fresh();
    ctx.governanceManager.setPolicy(policy('create'));
    await run(ctx);
    expect((await names(ctx)).length).toBeGreaterThan(0);
  });

  it('a caller write passes the caller actor to the policy and the audit entry', async () => {
    const ctx = fresh();
    const seen: GovernanceWriteContext[] = [];
    ctx.governanceManager.setPolicy(policy('none', seen));
    const memory = await ctx.agentMemory().workingMemory.createWorkingMemory('s1', 'the user likes tea', { agentId: 'agent-a' });
    expect(seen).toContainEqual({ actor: { kind: 'caller', id: 'agent-a' } });
    await new Promise(resolve => setTimeout(resolve, 20));
    const entries = await ctx.governanceManager.auditLog.query({ entityName: memory.name });
    expect(entries[0]?.agentId).toBe('agent-a');
  });

  it('MultiAgentMemoryManager.createAgentMemory runs as the owning agent', async () => {
    const ctx = fresh();
    const seen: GovernanceWriteContext[] = [];
    const multi = ctx.agentMemory().multiAgentManager;
    await multi.registerAgent('agent-b', { name: 'B' } as never);
    ctx.governanceManager.setPolicy(policy('none', seen));
    await multi.createAgentMemory('agent-b', { name: 'm1', entityType: 'note', observations: ['x'] } as never);
    expect(seen).toContainEqual({ actor: { kind: 'caller', id: 'agent-b' } });
  });

  it('a later setPolicy is seen by a manager built earlier', async () => {
    const ctx = fresh();
    const wm = ctx.agentMemory().workingMemory;
    await wm.createWorkingMemory('s1', 'first memory text', {});
    ctx.governanceManager.setPolicy(policy('create'));
    await expect(wm.createWorkingMemory('s1', 'second memory text', {})).rejects.toBeInstanceOf(GovernanceError);
  });

  describe('system writers', () => {
    async function seed(ctx: ManagerContext): Promise<string> {
      const memory = await ctx.agentMemory().workingMemory.createWorkingMemory('s1', 'a weak memory', { importance: 0 });
      return memory.name;
    }

    it('DecayEngine.forgetWeakMemories runs as system:DecayEngine; a denied entity is kept and reported, the rest is deleted', async () => {
      const ctx = fresh();
      const name = await seed(ctx);
      const other = (await ctx.agentMemory().workingMemory.createWorkingMemory('s1', 'another weak one', { importance: 0 })).name;
      const seen: GovernanceWriteContext[] = [];
      ctx.governanceManager.setPolicy({
        canDelete: (e, c) => { seen.push(c ?? {}); return e.name !== name; },
      });
      const result = await ctx.decayEngine.forgetWeakMemories({ effectiveImportanceThreshold: 100 });
      expect(result.deniedByPolicy).toEqual([name]);
      expect(result.forgottenNames).toEqual([other]);
      expect(await names(ctx)).toEqual([name]);
      expect(seen).toContainEqual({ actor: { kind: 'system', id: 'system:DecayEngine' } });
    });

    it('a policy can allow the system writer and deny callers', async () => {
      const ctx = fresh();
      const name = await seed(ctx);
      ctx.governanceManager.setPolicy({
        canDelete: (_e, c) => c?.actor?.kind === 'system',
      });
      const result = await ctx.decayEngine.forgetWeakMemories({ effectiveImportanceThreshold: 100 });
      expect(result.forgottenNames).toContain(name);
      expect(await names(ctx)).not.toContain(name);
      await new Promise(resolve => setTimeout(resolve, 20));
      const entries = await ctx.governanceManager.auditLog.query({ entityName: name, operation: 'delete' });
      expect(entries[0]?.agentId).toBe('system:DecayEngine');
    });

    it('ConsolidationPipeline.promoteMemory runs as system:ConsolidationPipeline and a deny-update policy refuses it', async () => {
      const ctx = fresh();
      const name = await seed(ctx);
      const seen: GovernanceWriteContext[] = [];
      ctx.governanceManager.setPolicy(policy('update', seen));
      await expect(ctx.agentMemory().consolidationPipeline.promoteMemory(name, 'semantic')).rejects.toBeInstanceOf(GovernanceError);
      expect(seen).toContainEqual({ actor: { kind: 'system', id: 'system:ConsolidationPipeline' } });
    });

    it('DecayEngine.reinforceMemories is checked as an update', async () => {
      const ctx = fresh();
      const name = await seed(ctx);
      ctx.governanceManager.setPolicy(policy('update'));
      await expect(ctx.decayEngine.reinforceMemories([name])).rejects.toBeInstanceOf(GovernanceError);
    });
  });

  it('HierarchyManager.setEntityParent: a deny-update policy refuses the write', async () => {
    const ctx = fresh();
    await ctx.entityManager.createEntities([
      { name: 'child', entityType: 'note', observations: [] },
      { name: 'parent', entityType: 'note', observations: [] },
    ] as Entity[]);
    ctx.governanceManager.setPolicy(policy('update'));
    await expect(ctx.hierarchyManager.setEntityParent('child', 'parent')).rejects.toBeInstanceOf(GovernanceError);
    expect((await ctx.storage.loadGraph()).entities.find(e => e.name === 'child')?.parentId).toBeUndefined();
  });

  it('SessionManager.startSession with a previous session checks both writes before it writes', async () => {
    const ctx = fresh();
    const sm = ctx.agentMemory().sessionManager;
    const first = await sm.startSession({});
    await sm.endSession(first.name);
    const before = (await ctx.storage.loadGraph()).entities.find(e => e.name === first.name) as Entity;
    ctx.governanceManager.setPolicy(policy('create'));
    await expect(sm.startSession({ previousSessionId: first.name })).rejects.toBeInstanceOf(GovernanceError);
    const after = (await ctx.storage.loadGraph()).entities.find(e => e.name === first.name) as Entity;
    expect(after).toEqual(before);
  });
});
