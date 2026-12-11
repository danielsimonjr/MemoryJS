import { describe, it, expect, vi, beforeAll, afterAll, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { GovernanceError } from '../../../src/features/GovernanceManager.js';
import type { Entity } from '../../../src/types/index.js';
import { RefConflictError } from '../../../src/utils/errors.js';

// Attacks on the governed write gate: atomic multi-write methods, and caller identities that imitate a system writer.
describe('governed write gate: atomicity and actor integrity', () => {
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
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-agent-gov-review-'));
  });
  afterAll(async () => {
    for (const ctx of contexts) await ctx.closeAsync();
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

  const agentEntity = (name: string, observations: string[]): Entity => ({
    name, entityType: 'memory', observations, memoryType: 'working', accessCount: 0, confidence: 0.5, confirmationCount: 0, visibility: 'private',
  } as unknown as Entity);

  it('ConsolidationPipeline.mergeMemories: a denial on a relation endpoint leaves every source entity in place', async () => {
    const ctx = fresh();
    await ctx.entityManager.createEntities([
      agentEntity('a', ['fact one']),
      agentEntity('b', ['fact two']),
      { name: 'third', entityType: 'note', observations: [] } as Entity,
    ]);
    await ctx.relationManager.createRelations([{ from: 'b', to: 'third', relationType: 'mentions' }]);
    ctx.governanceManager.setPolicy({ canUpdate: (e) => e.name !== 'third' });

    await expect(ctx.agentMemory().consolidationPipeline.mergeMemories(['a', 'b'], 'merge_observations'))
      .rejects.toBeInstanceOf(GovernanceError);

    const graph = await ctx.storage.loadGraph();
    expect(graph.entities.map(e => e.name).sort()).toEqual(['a', 'b', 'third']);
    expect(graph.entities.find(e => e.name === 'a')?.observations).toEqual(['fact one']);
    expect(graph.entities.find(e => e.name === 'b')?.observations).toEqual(['fact two']);
    expect(graph.relations).toHaveLength(1);
  });

  it('ConsolidationPipeline.mergeMemories: a deny-delete policy leaves the survivor unchanged', async () => {
    const ctx = fresh();
    await ctx.entityManager.createEntities([agentEntity('a', ['fact one']), agentEntity('b', ['fact two'])]);
    ctx.governanceManager.setPolicy({ canDelete: () => false });
    await expect(ctx.agentMemory().consolidationPipeline.mergeMemories(['a', 'b'], 'merge_observations'))
      .rejects.toBeInstanceOf(GovernanceError);
    const graph = await ctx.storage.loadGraph();
    expect(graph.entities.find(e => e.name === 'a')?.observations).toEqual(['fact one']);
    expect(graph.entities.map(e => e.name).sort()).toEqual(['a', 'b']);
  });

  it('ArtifactManager.createArtifact: a ref collision under a deny-delete policy retries and leaves no orphan entity', async () => {
    const ctx = fresh();
    ctx.governanceManager.setPolicy({ canDelete: () => false });
    const manager = ctx.artifactManager;
    const register = ctx.entityManager.registerRef.bind(ctx.entityManager);
    let calls = 0;
    vi.spyOn(ctx.entityManager, 'registerRef').mockImplementation(async (ref, name, description) => {
      if (calls++ === 0) throw new RefConflictError(ref);
      return register(ref, name, description);
    });
    const artifact = await manager.createArtifact({ content: 'x = 1', toolName: 'tool', artifactType: 'code' } as never);
    const graph = await ctx.storage.loadGraph();
    expect(graph.entities.map(e => e.name)).toEqual([artifact.name]);
  });

  it('ArtifactManager.createArtifact: a deny-create policy leaves no ref behind', async () => {
    const ctx = fresh();
    ctx.governanceManager.setPolicy({ canCreate: () => false });
    await expect(ctx.artifactManager.createArtifact({ content: 'x', toolName: 'tool', artifactType: 'code' } as never))
      .rejects.toBeInstanceOf(GovernanceError);
    expect(await ctx.refIndex.listRefs()).toEqual([]);
  });

  it('WorkThreadManager: a denied write leaves the in-memory thread and the map unchanged', async () => {
    const ctx = fresh();
    const threads = ctx.agentMemory().workThreadManager;
    const parent = await threads.create('parent');
    const blocker = await threads.create('blocker');
    ctx.governanceManager.setPolicy({ canCreate: () => false });
    await expect(threads.create('child')).rejects.toBeInstanceOf(GovernanceError);
    expect(threads.list().map(t => t.id).sort()).toEqual([parent.id, blocker.id].sort());

    ctx.governanceManager.setPolicy({ canUpdate: () => false });
    await expect(threads.claim(parent.id, 'agent-a')).rejects.toBeInstanceOf(GovernanceError);
    expect(threads.get(parent.id)?.status).toBe('open');
    expect(threads.get(parent.id)?.owner).toBeUndefined();
  });

  it('WorkThreadManager.block: a denial on the blocker endpoint leaves the thread unblocked in storage and memory', async () => {
    const ctx = fresh();
    const threads = ctx.agentMemory().workThreadManager;
    const a = await threads.create('a');
    const b = await threads.create('b');
    await threads.claim(a.id, 'agent-a');
    ctx.governanceManager.setPolicy({ canUpdate: (e) => e.name !== b.id });
    await expect(threads.block(a.id, [b.id])).rejects.toBeInstanceOf(GovernanceError);
    expect(threads.get(a.id)?.status).toBe('active');
    const stored = (await ctx.storage.loadGraph()).entities.find(e => e.name === a.id);
    expect(stored?.observations.join('\n')).not.toContain('blocked');
  });

  it('WorkThreadManager.create with a parent: a denial on the parent endpoint stores nothing', async () => {
    const ctx = fresh();
    const threads = ctx.agentMemory().workThreadManager;
    const parent = await threads.create('parent');
    ctx.governanceManager.setPolicy({ canUpdate: (e) => e.name !== parent.id });
    await expect(threads.create('child', { parentId: parent.id })).rejects.toBeInstanceOf(GovernanceError);
    expect((await ctx.storage.loadGraph()).entities.map(e => e.name)).toEqual([parent.id]);
    expect(threads.list()).toHaveLength(1);
  });

  it('DreamEngine: a denied entity is skipped and reported, the sweep updates the others', async () => {
    const ctx = fresh();
    const obs = ['alpha project budget review', 'beta release planning meeting', 'gamma customer feedback notes'];
    await ctx.entityManager.createEntities([
      { name: 'e1', entityType: 'note', observations: obs },
      { name: 'e2', entityType: 'note', observations: obs },
      { name: 'e3', entityType: 'note', observations: obs },
    ] as Entity[]);
    ctx.governanceManager.setPolicy({ canUpdate: (e) => e.name !== 'e1' });
    const phases = {
      temporalAnchoring: false, freshnessSweep: false, entropyPruning: false, consolidation: false,
      compression: false, entityEnrichment: true, patternPromotion: false, graphHygiene: false,
    };
    const result = await ctx.dreamEngine({ phases }).runDreamCycle();
    const phase = result.phases.find(p => p.name === 'entityEnrichment');
    expect(phase?.errors).toEqual([]);
    expect(phase?.metrics).toMatchObject({ summaries: 2, deniedByPolicy: 1 });
    const graph = await ctx.storage.loadGraph();
    const summarized = graph.entities.filter(e => e.observations.some(o => o.startsWith('[summary]'))).map(e => e.name);
    expect(summarized.sort()).toEqual(['e2', 'e3']);
  });

  it('WorkingMemoryManager.clearExpired: a denied memory is kept and reported, the others are cleared', async () => {
    const ctx = fresh();
    const wm = ctx.agentMemory().workingMemory;
    const kept = (await wm.createWorkingMemory('s1', 'protected note')).name;
    const gone = (await wm.createWorkingMemory('s1', 'plain note')).name;
    const past = new Date(Date.now() - 60_000).toISOString();
    for (const name of [kept, gone]) await ctx.storage.updateEntity(name, { expiresAt: past } as Partial<Entity>);
    ctx.governanceManager.setPolicy({ canDelete: (e) => e.name !== kept });

    expect(await wm.clearExpired()).toBe(1);
    expect(wm.lastDeniedByPolicy).toEqual([kept]);
    expect((await ctx.storage.loadGraph()).entities.map(e => e.name)).toEqual([kept]);
    const visible = await wm.getSessionMemories('s1', { excludeExpired: true } as never);
    expect(visible).toEqual([]);
  });

  it.each(['profile', 'Diary'])('ArtifactManager.createArtifact refuses tool name %s, which makes a reserved entity name', async (toolName) => {
    const ctx = fresh();
    await expect(ctx.artifactManager.createArtifact({ content: 'x', toolName, artifactType: 'code' } as never))
      .rejects.toThrow(/reserved/);
    expect((await ctx.storage.loadGraph()).entities).toEqual([]);
  });

  it('SessionManager.startSession refuses a caller session id in a reserved namespace', async () => {
    const ctx = fresh();
    await expect(ctx.agentMemory().sessionManager.startSession({ sessionId: 'profile-agent-a' }))
      .rejects.toThrow(/reserved/);
    expect((await ctx.storage.loadGraph()).entities).toEqual([]);
  });

  it('HeuristicManager.add refuses a caller id in a reserved namespace', async () => {
    const ctx = fresh();
    await expect(ctx.heuristicManager.add({ id: 'diary-agent-a', condition: 'c', action: 'a' } as never))
      .rejects.toThrow(/reserved/);
    expect((await ctx.storage.loadGraph()).entities).toEqual([]);
  });

  it('SessionCheckpoint: a deny-update policy refuses the checkpoint and leaves the session unchanged', async () => {
    const ctx = fresh();
    const am = ctx.agentMemory();
    const session = await am.sessionManager.startSession({});
    const before = structuredClone((await ctx.storage.loadGraph()).entities.find(e => e.name === session.name));
    ctx.governanceManager.setPolicy({ canUpdate: () => false });
    await expect(am.checkpointSession(session.name)).rejects.toBeInstanceOf(GovernanceError);
    const after = (await ctx.storage.loadGraph()).entities.find(e => e.name === session.name);
    expect(after).toEqual(before);
  });

  it('SQLite backend: the governed view denies, allows, audits and keeps the visibility fields after a reopen', async () => {
    const file = path.join(tmpDir, `s-${counter++}.db`);
    const ctx = new ManagerContext({ storagePath: file, storageType: 'sqlite' });
    ctx.governanceManager.setPolicy({ canCreate: (_e, c) => c?.actor?.id !== 'guest' });
    const wm = ctx.agentMemory().workingMemory;
    await expect(wm.createWorkingMemory('s1', 'denied', { agentId: 'guest' })).rejects.toBeInstanceOf(GovernanceError);
    const kept = await wm.createWorkingMemory('s1', 'allowed', { agentId: 'agent-a' });
    await ctx.entityManager.updateEntity(kept.name, { allowedRoles: ['admin'], visibleUntil: '2030-01-01T00:00:00.000Z' } as never);
    expect((await ctx.storage.loadGraph()).entities.map(e => e.name)).toEqual([kept.name]);
    await ctx.closeAsync();

    const reopened = new ManagerContext({ storagePath: file, storageType: 'sqlite' });
    const entity = (await reopened.storage.loadGraph()).entities.find(e => e.name === kept.name) as Record<string, unknown>;
    expect(entity.allowedRoles).toEqual(['admin']);
    expect(entity.visibleUntil).toBe('2030-01-01T00:00:00.000Z');
    await reopened.closeAsync();
  });

  it.each(['jsonl', 'sqlite'] as const)('MemoryEngine.addTurn stores the turn and its hash in one write (%s)', async (storageType) => {
    const ctx = new ManagerContext({ storagePath: path.join(tmpDir, `me-${counter++}.${storageType === 'sqlite' ? 'db' : 'jsonl'}`), storageType });
    ctx.governanceManager.setPolicy({ canUpdate: () => false });
    const result = await ctx.memoryEngine.addTurn('the user prefers tea', { sessionId: 's1', role: 'user' } as never);
    const stored = (await ctx.storage.loadGraph()).entities.find(e => e.name === result.entity?.name) as Record<string, unknown>;
    expect(stored.contentHash).toMatch(/^[0-9a-f]{64}$/);
    const again = await ctx.memoryEngine.addTurn('the user prefers tea', { sessionId: 's1', role: 'user' } as never);
    expect(again.duplicateDetected).toBe(true);
    expect(again.duplicateTier).toBe('exact');

    ctx.governanceManager.setPolicy({ canCreate: () => false });
    await expect(ctx.memoryEngine.addTurn('another turn', { sessionId: 's1', role: 'user' } as never)).rejects.toBeInstanceOf(GovernanceError);
    expect((await ctx.storage.loadGraph()).entities).toHaveLength(1);
    await ctx.closeAsync();
  });
});
