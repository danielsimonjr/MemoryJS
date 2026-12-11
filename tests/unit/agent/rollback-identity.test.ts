import { describe, it, expect, vi, beforeAll, afterAll, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import type { Entity } from '../../../src/types/index.js';

// A rollback restores a state that the caller was allowed to hold, so the policy does not refuse it.
describe.each(['jsonl', 'sqlite'] as const)('rollback after an I/O failure on the %s backend', backend => {
  let tmpDir: string;
  let counter = 0;
  let savedFlag: string | undefined;
  const contexts: ManagerContext[] = [];
  const fresh = (): ManagerContext => {
    const ctx = new ManagerContext({
      storagePath: path.join(tmpDir, `r-${counter++}.${backend === 'jsonl' ? 'jsonl' : 'db'}`), storageType: backend,
    });
    contexts.push(ctx);
    return ctx;
  };
  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `memoryjs-rollback-${backend}-`));
  });
  afterAll(async () => {
    for (const ctx of contexts) {
      await ctx.flushAudits();
      await (ctx.storage as { close?: () => Promise<void> | void }).close?.();
    }
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 25 });
  });
  beforeEach(() => {
    savedFlag = process.env.MEMORY_GOVERNANCE_ENABLED;
    process.env.MEMORY_GOVERNANCE_ENABLED = 'true';
  });
  afterEach(() => {
    vi.restoreAllMocks();
    if (savedFlag === undefined) delete process.env.MEMORY_GOVERNANCE_ENABLED;
    else process.env.MEMORY_GOVERNANCE_ENABLED = savedFlag;
  });

  const memory = (name: string, observations: string[]): Entity => ({
    name, entityType: 'memory', observations, memoryType: 'working', accessCount: 0, confidence: 0.5, confirmationCount: 0, visibility: 'private',
  } as unknown as Entity);

  it('ConsolidationPipeline.mergeMemories: a failed relation write under a deny-create policy restores every entity', async () => {
    const ctx = fresh();
    await ctx.entityManager.createEntities([memory('a', ['fact one']), memory('b', ['fact two']), { name: 'third', entityType: 'note', observations: [] } as Entity]);
    await ctx.relationManager.createRelations([{ from: 'b', to: 'third', relationType: 'mentions' }]);
    ctx.governanceManager.setPolicy({ canCreate: () => false });
    const failure = new Error('disk full');
    vi.spyOn(ctx.storage as { appendRelations: (r: unknown[]) => Promise<void> }, 'appendRelations').mockRejectedValueOnce(failure);

    await expect(ctx.agentMemory().consolidationPipeline.mergeMemories(['a', 'b'], 'merge_observations')).rejects.toBe(failure);

    const graph = await ctx.storage.loadGraph();
    expect(graph.entities.map(e => e.name).sort()).toEqual(['a', 'b', 'third']);
    expect(graph.entities.find(e => e.name === 'a')?.observations).toEqual(['fact one']);
    expect(graph.relations.map(r => `${r.from}>${r.to}`)).toEqual(['b>third']);
  });

  it('ConsolidationPipeline.mergeMemories: the rollback keeps a field that another writer changed after the merge wrote it', async () => {
    const ctx = fresh();
    await ctx.entityManager.createEntities([memory('a', ['fact one']), memory('b', ['fact two']), { name: 'third', entityType: 'note', observations: [] } as Entity]);
    await ctx.relationManager.createRelations([{ from: 'b', to: 'third', relationType: 'mentions' }]);
    const failure = new Error('disk full');
    const raw = ctx.storage as { appendRelations: (r: unknown[]) => Promise<void> };
    vi.spyOn(raw, 'appendRelations').mockImplementationOnce(async () => {
      // Another writer changes the survivor while the merge runs; then the merge fails.
      await ctx.storage.updateEntity('a', { observations: ['written by another writer'] });
      throw failure;
    });

    await expect(ctx.agentMemory().consolidationPipeline.mergeMemories(['a', 'b'], 'merge_observations')).rejects.toBe(failure);

    expect(ctx.storage.getEntityByName('a')?.observations).toEqual(['written by another writer']);
    expect(ctx.storage.getEntityByName('b')?.observations).toEqual(['fact two']);
  });

  it('ConsolidationPipeline.mergeMemories: the rollback never overwrites an entity that another writer created meanwhile', async () => {
    const ctx = fresh();
    await ctx.entityManager.createEntities([memory('a', ['fact one']), memory('b', ['fact two']), { name: 'third', entityType: 'note', observations: [] } as Entity]);
    await ctx.relationManager.createRelations([{ from: 'b', to: 'third', relationType: 'mentions' }]);
    const raw = ctx.storage as { appendRelations: (r: unknown[]) => Promise<void> };
    vi.spyOn(raw, 'appendRelations').mockImplementationOnce(async () => {
      // The merge deleted 'b'; another writer creates a new 'b' before the merge fails.
      await ctx.storage.appendEntity({ name: 'b', entityType: 'note', observations: ['new b'] } as Entity);
      throw new Error('disk full');
    });

    await expect(ctx.agentMemory().consolidationPipeline.mergeMemories(['a', 'b'], 'merge_observations')).rejects.toThrow(/rollback.*"b"|"b".*rollback/s);
    expect(ctx.storage.getEntityByName('b')?.observations).toEqual(['new b']);
  });

  it('WorkThreadManager: a failed write restores a nested field that the change mutated in place', async () => {
    const ctx = fresh();
    const threads = ctx.agentMemory().workThreadManager;
    const thread = await threads.create('job', { metadata: { step: { n: 1 } } } as never);
    const failure = new Error('disk full');
    vi.spyOn(ctx.storage, 'updateEntity').mockRejectedValueOnce(failure);
    const internal = threads as unknown as { updateThread(id: string, apply: (t: { metadata?: { step: { n: number } } }) => void): Promise<unknown> };

    await expect(internal.updateThread(thread.id, t => { t.metadata!.step.n = 2; })).rejects.toBe(failure);
    expect((threads.get(thread.id) as { metadata?: { step: { n: number } } }).metadata?.step.n).toBe(1);
  });
});
