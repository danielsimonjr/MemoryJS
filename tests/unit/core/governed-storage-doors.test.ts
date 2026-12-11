import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { governStorage } from '../../../src/core/governedStorage.js';
import type { GovernanceHooks } from '../../../src/core/EntityManager.js';
import { GovernanceError } from '../../../src/features/GovernanceManager.js';
import type { Entity, IGraphStorage } from '../../../src/types/index.js';

// Every door of the governed view: a write through any member obeys the policy, and no reader hands out a live object.
describe.each(['jsonl', 'sqlite'] as const)('governed storage doors on the %s backend', backend => {
  let tmpDir: string;
  let counter = 0;
  const contexts: ManagerContext[] = [];

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `memoryjs-gov-doors-${backend}-`));
  });
  afterAll(async () => {
    // The governance audit appends after the write returns; wait for it before the storage closes and the folder goes.
    for (const ctx of contexts) await ctx.flushAudits();
    for (const ctx of contexts) await (ctx.storage as { close?: () => Promise<void> | void }).close?.();
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 25 });
  });

  const entity = (name: string, extra: Partial<Entity> = {}): Entity =>
    ({ name, entityType: 'note', observations: [`about ${name}`], ...extra }) as Entity;

  async function setup(hooks: GovernanceHooks): Promise<{ raw: IGraphStorage; view: IGraphStorage }> {
    const file = path.join(tmpDir, `m-${counter++}.${backend === 'jsonl' ? 'jsonl' : 'db'}`);
    const ctx = new ManagerContext({ storagePath: file, storageType: backend });
    contexts.push(ctx);
    const raw = ctx.storage;
    await raw.saveGraph({
      entities: [entity('mine'), entity('theirs', { visibility: 'private', agentId: 'owner' } as Partial<Entity>), entity('other')],
      relations: [{ from: 'mine', to: 'theirs', relationType: 'knows' }],
    });
    return { raw, view: governStorage(raw, () => hooks) };
  }

  it('transaction(): a batch from the governed view obeys a deny-create policy', async () => {
    const { raw, view } = await setup({ canCreate: () => false });
    type Batch = { createEntity(e: Entity): unknown; execute(): Promise<{ success: boolean; error?: string }> };
    const withBatch = view as unknown as { transaction?: () => Batch };
    // Only the JSONL storage has `transaction()`; the view adds no member that the storage lacks.
    expect(typeof withBatch.transaction).toBe(backend === 'jsonl' ? 'function' : 'undefined');
    if (!withBatch.transaction) return;
    const tx = withBatch.transaction();
    tx.createEntity(entity('smuggled'));
    const result = await tx.execute();
    expect(result.success).toBe(false);
    expect(result.error).toMatch(/governance|denied|not allowed/i);
    expect(raw.getEntityByName('smuggled')).toBeUndefined();
  });

  it('deleteEntities: the cascade asks canUpdate for the other endpoint and refuses the whole delete', async () => {
    const { raw, view } = await setup({ canUpdate: e => e.name !== 'theirs' });
    await expect(view.deleteEntities!(['mine'])).rejects.toBeInstanceOf(GovernanceError);
    expect(raw.getEntityByName('mine')).toBeDefined();
    expect(raw.getRelationsFor('theirs')).toHaveLength(1);
  });

  it('deleteEntities: a cascade whose other endpoint is allowed deletes the entity and the relation', async () => {
    const { raw, view } = await setup({ canUpdate: () => true });
    await view.deleteEntities!(['mine']);
    expect(raw.getEntityByName('mine')).toBeUndefined();
    expect(raw.getRelationsFor('theirs')).toHaveLength(0);
  });

  it('in-place mutation: a reader of the governed view returns no live object, so a save cannot hide a change', async () => {
    const { raw, view } = await setup({ canUpdate: e => e.name !== 'theirs' });
    const live = view.getEntityByName('theirs') as { visibility?: string } | undefined;
    expect(live).toBeDefined();
    try {
      live!.visibility = 'public';
    } catch {
      // A frozen result refuses the write; that also closes the door.
    }
    for (const e of view.getEntitiesByType('note')) {
      try { (e as { visibility?: string }).visibility = 'public'; } catch { /* frozen */ }
    }
    for (const r of view.getRelationsFor('theirs')) {
      try { (r as { relationType: string }).relationType = 'owns'; } catch { /* frozen */ }
    }
    const cached = view.cachedGraph;
    if (cached) {
      for (const e of cached.entities) {
        try { (e as { visibility?: string }).visibility = 'public'; } catch { /* frozen */ }
      }
    }
    const loaded = await view.loadGraph();
    for (const e of loaded.entities) {
      try { (e as { visibility?: string }).visibility = 'public'; } catch { /* frozen */ }
    }
    expect((raw.getEntityByName('theirs') as { visibility?: string }).visibility).toBe('private');
    expect(raw.getRelationsFor('theirs')[0].relationType).toBe('knows');

    // A save of a mutated copy is a change, and the gate sees it.
    const graph = await view.getGraphForMutation();
    (graph.entities.find(e => e.name === 'theirs') as { visibility?: string }).visibility = 'public';
    await expect(view.saveGraph(graph)).rejects.toBeInstanceOf(GovernanceError);
    expect((raw.getEntityByName('theirs') as { visibility?: string }).visibility).toBe('private');
  });

  it('in-place mutation: setMemoryVisibility asks the policy about the visibility change', async () => {
    const saved = process.env.MEMORY_GOVERNANCE_ENABLED;
    process.env.MEMORY_GOVERNANCE_ENABLED = 'true';
    try {
      const file = path.join(tmpDir, `m-${counter++}.${backend === 'jsonl' ? 'jsonl' : 'db'}`);
      const ctx = new ManagerContext({ storagePath: file, storageType: backend });
      contexts.push(ctx);
      await ctx.entityManager.createEntities([{
        name: 'secret', entityType: 'memory', observations: ['x'], memoryType: 'semantic', agentId: 'a1',
        visibility: 'private', accessCount: 0, confidence: 0.5, confirmationCount: 0,
      } as unknown as Entity]);
      ctx.governanceManager.setPolicy({ canUpdate: (_e, updates) => !('visibility' in (updates as object)) });
      const multi = ctx.agentMemory().multiAgentManager;
      await expect(multi.setMemoryVisibility('secret', 'a1', 'public')).rejects.toBeInstanceOf(GovernanceError);
      expect((ctx.storage.getEntityByName('secret') as { visibility?: string }).visibility).toBe('private');
    } finally {
      if (saved === undefined) delete process.env.MEMORY_GOVERNANCE_ENABLED;
      else process.env.MEMORY_GOVERNANCE_ENABLED = saved;
    }
  });

  it('in-place mutation: the governed loadGraph view follows a write made by another path', async () => {
    const { raw, view } = await setup({});
    expect((await view.loadGraph()).entities).toHaveLength(3);
    await raw.appendEntity(entity('later'));
    expect((await view.loadGraph()).entities.map(e => e.name)).toContain('later');
    expect(view.cachedGraph?.entities.map(e => e.name)).toContain('later');
  });
});
