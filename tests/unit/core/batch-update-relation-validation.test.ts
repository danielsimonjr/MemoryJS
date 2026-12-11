import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { TransactionManager } from '../../../src/core/TransactionManager.js';
import type { Entity } from '../../../src/types/index.js';

// An update and a relation create in `ctx.batch()` or in a transaction go through the schemas of
// `EntityManager.updateEntity` and `RelationManager.createRelations`, and a relation needs both endpoints.
describe('batch and transaction updates and relation creates are validated', () => {
  let tmpDir: string;
  let counter = 0;
  const fresh = async (): Promise<ManagerContext> => {
    const ctx = new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));
    await ctx.entityManager.createEntities([
      { name: 'A', entityType: 'doc', observations: [] } as unknown as Entity,
      { name: 'B', entityType: 'doc', observations: [] } as unknown as Entity,
    ]);
    return ctx;
  };

  beforeAll(() => { tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-batch-upd-')); });
  afterAll(() => { fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 25 }); });

  it('an update cannot rename an entity or store a key that the update schema does not list', async () => {
    const ctx = await fresh();
    const result = await ctx.batch(b => { b.updateEntity('A', { name: 'Z', isAdmin: true, importance: 3 } as unknown as Partial<Entity>); });
    expect(result.success).toBe(true);
    const a = (await ctx.storage.loadGraph()).entities.find(e => e.name === 'A') as unknown as Record<string, unknown>;
    expect(a).toBeDefined();
    expect(a.importance).toBe(3);
    expect(a.isAdmin).toBeUndefined();
  });

  it('an update with an invalid value is refused', async () => {
    const ctx = await fresh();
    const result = await ctx.batch(b => { b.updateEntity('A', { importance: 99 }); });
    expect(result.success).toBe(false);
    expect(result.error).toContain('importance');
    const tm = new TransactionManager(ctx.storage);
    tm.begin();
    tm.updateEntity('A', { tags: [' '] });
    const committed = await tm.commit();
    expect(committed.success).toBe(false);
    expect(committed.error).toContain('tags.0');
  });

  it('a relation with a blank type is refused', async () => {
    const ctx = await fresh();
    const result = await ctx.batch(b => { b.createRelation({ from: 'A', to: 'B', relationType: ' ' }); });
    expect(result.success).toBe(false);
    expect(result.error).toContain('relationType');
    expect((await ctx.storage.loadGraph()).relations).toEqual([]);
  });

  it('a relation to an entity that does not exist is refused, also without validateBeforeExecute and in a transaction', async () => {
    const ctx = await fresh();
    const result = await ctx.batch(b => { b.createRelation({ from: 'A', to: 'Ghost', relationType: 'r' }); }, { validateBeforeExecute: false });
    expect(result.success).toBe(false);
    expect(result.error).toContain('Ghost');
    const tm = new TransactionManager(ctx.storage);
    tm.begin();
    tm.createRelation({ from: 'Ghost', to: 'A', relationType: 'r' });
    const committed = await tm.commit();
    expect(committed.success).toBe(false);
    expect(committed.error).toContain('Ghost');
    expect((await ctx.storage.loadGraph()).relations).toEqual([]);
  });
});
