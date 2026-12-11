import { describe, it, expect, beforeAll, afterAll, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { TransactionManager } from '../../../src/core/TransactionManager.js';
import { GRAPH_LIMITS } from '../../../src/utils/constants.js';
import { GovernanceError } from '../../../src/features/GovernanceManager.js';
import type { Entity } from '../../../src/types/index.js';

// `ctx.batch()` creates and `EntityManager.createEntities` share one create routine: the same input gives the same
// stored entity, apart from the two timestamps (a batch stamps its run time).
describe('create parity: ctx.batch(), TransactionManager and EntityManager.createEntities', () => {
  let tmpDir: string;
  let counter = 0;
  const contexts: ManagerContext[] = [];
  const fresh = (): ManagerContext => {
    const ctx = new ManagerContext({ storagePath: path.join(tmpDir, `p-${counter++}.jsonl`), defaultProjectId: 'proj-1' });
    contexts.push(ctx);
    return ctx;
  };

  beforeAll(() => { tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-create-parity-')); });
  afterAll(async () => {
    for (const ctx of contexts) await ctx.closeAsync();
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 25 });
  });
  afterEach(() => { delete process.env.MEMORY_GOVERNANCE_ENABLED; });

  const inputs: Array<Omit<Entity, 'createdAt' | 'lastModified'>> = [
    { name: 'plain', entityType: 'note', observations: ['a'] },
    { name: 'tagged', entityType: 'note', observations: [], tags: ['Alpha', 'BETA'], importance: 7 },
    { name: 'own-project', entityType: 'note', observations: [], projectId: 'other' },
    { name: 'own-id', entityType: 'note', observations: [], id: 'fixed-id' } as Entity,
  ];

  const strip = (e: Entity): Record<string, unknown> => {
    const { createdAt: _c, lastModified: _l, id, ...rest } = e;
    return { ...rest, hasId: typeof id === 'string' && id.length > 0, ...(id === 'fixed-id' ? { id } : {}) };
  };

  it.each(inputs)('stores the same entity for $name', async (input) => {
    const viaManager = fresh();
    const viaBatch = fresh();
    await viaManager.entityManager.createEntities([structuredClone(input) as Entity]);
    const result = await viaBatch.batch(b => { b.createEntity(structuredClone(input)); });
    expect(result.success).toBe(true);
    const a = (await viaManager.storage.loadGraph()).entities[0] as Entity;
    const b = (await viaBatch.storage.loadGraph()).entities[0] as Entity;
    expect(strip(b)).toEqual(strip(a));
  });

  it('both refuse an importance outside 0 to 10', async () => {
    const bad = { name: 'bad', entityType: 'note', observations: [], importance: 11 };
    await expect(fresh().entityManager.createEntities([bad as Entity])).rejects.toThrow();
    const result = await fresh().batch(b => { b.createEntity(bad); });
    expect(result.success).toBe(false);
  });

  it('a batch asks canCreate only for a name that does not exist', async () => {
    process.env.MEMORY_GOVERNANCE_ENABLED = 'true';
    const ctx = fresh();
    await ctx.entityManager.createEntities([{ name: 'dup', entityType: 'note', observations: [] } as Entity]);
    const asked: string[] = [];
    ctx.governanceManager.setPolicy({ canCreate: (e) => { asked.push(e.name); return false; } });
    const result = await ctx.batch(b => { b.createEntity({ name: 'dup', entityType: 'note', observations: [] }); });
    expect(result.success).toBe(false);
    expect(result.error).toContain('already exists');
    expect(asked).toEqual([]);
    const denied = await ctx.batch(b => { b.createEntity({ name: 'new', entityType: 'note', observations: [] }); });
    expect(denied.success).toBe(false);
    expect(asked).toEqual(['new']);
    void GovernanceError;
  });

  // The three create paths, each run as one call. The outcome is 'ok', or the error text.
  type Path = 'createEntities' | 'batch' | 'transaction';
  const PATHS: Path[] = ['createEntities', 'batch', 'transaction'];
  async function create(ctx: ManagerContext, via: Path, entities: Array<Omit<Entity, 'createdAt' | 'lastModified'>>): Promise<string> {
    if (via === 'createEntities') {
      return ctx.entityManager.createEntities(entities as Entity[]).then(() => 'ok', (e: Error) => `${e.message} ${JSON.stringify((e as { errors?: unknown }).errors ?? '')}`);
    }
    if (via === 'batch') {
      const result = await ctx.batch(b => { for (const e of entities) b.createEntity(e); });
      return result.success ? 'ok' : String(result.error);
    }
    const tx = new TransactionManager(ctx.storage);
    tx.begin();
    for (const e of entities) tx.createEntity(e);
    const result = await tx.commit();
    return result.success ? 'ok' : String(result.error);
  }

  it.each(PATHS)('%s: a repeated name inside one call refuses the whole call and names the duplicate', async via => {
    const ctx = fresh();
    const outcome = await create(ctx, via, [
      { name: 'single', entityType: 'note', observations: [] },
      { name: 'twin', entityType: 'note', observations: ['1'] },
      { name: 'twin', entityType: 'note', observations: ['2'] },
    ]);
    expect(outcome).toMatch(/"twin" appears more than once/);
    expect((await ctx.storage.loadGraph()).entities).toEqual([]);
  });

  it.each(PATHS)('%s: the graph-size limit reached part-way through the call refuses the whole call', async via => {
    const ctx = fresh();
    await ctx.entityManager.createEntities([{ name: 'existing', entityType: 'note', observations: [] } as Entity]);
    const limits = GRAPH_LIMITS as { MAX_ENTITIES: number };
    const saved = limits.MAX_ENTITIES;
    limits.MAX_ENTITIES = 2;
    try {
      const outcome = await create(ctx, via, [
        { name: 'fits', entityType: 'note', observations: [] },
        { name: 'over', entityType: 'note', observations: [] },
      ]);
      expect(outcome).toMatch(/Graph size limit exceeded/);
    } finally {
      limits.MAX_ENTITIES = saved;
    }
    expect((await ctx.storage.loadGraph()).entities.map(e => e.name)).toEqual(['existing']);
  });

  it.each(PATHS)('%s: a retry after a failure leaves the input unchanged and keeps a given id', async via => {
    const ctx = fresh();
    const input = [
      { name: 'given', entityType: 'note', observations: [], id: 'fixed-id' },
      { name: 'fresh', entityType: 'note', observations: [] },
    ];
    const before = structuredClone(input);
    expect(await create(ctx, via, [...input, { name: 'given', entityType: 'note', observations: [] }])).not.toBe('ok');
    expect(input).toEqual(before);
    expect(await create(ctx, via, input)).toBe('ok');
    expect(input).toEqual(before);
    expect(ctx.storage.getEntityByName('given')?.id).toBe('fixed-id');
    expect(ctx.storage.getEntityByName('fresh')?.id).toMatch(/^[0-9a-f-]{36}$/);
  });
});
