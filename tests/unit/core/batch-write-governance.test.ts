import { describe, it, expect, beforeAll, afterAll, beforeEach, afterEach, vi } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { TransactionManager, BatchTransaction } from '../../../src/core/TransactionManager.js';
import type { GovernanceAuditEvent, GovernanceHooks } from '../../../src/core/EntityManager.js';
import type { Entity } from '../../../src/types/index.js';

type Op = (w: {
  updateEntity(name: string, updates: Partial<Entity>): unknown;
  deleteEntity(name: string): unknown;
  createRelation(relation: { from: string; to: string; relationType: string }): unknown;
  deleteRelation(from: string, to: string, relationType: string): unknown;
}) => void;

// Every write of `ctx.batch()`, `BatchTransaction` and `TransactionManager` obeys the governance policy as the
// managers do: an update or an observation change asks `canUpdate`, a delete asks `canDelete`, a relation change asks
// `canUpdate` for both endpoints. A committed write sends one audit event per changed entity; a refused one sends none.
describe('batch and transaction writes: governance and audit', () => {
  let tmpDir: string;
  let counter = 0;
  const contexts: ManagerContext[] = [];
  const fresh = (): ManagerContext => {
    const ctx = new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));
    contexts.push(ctx);
    return ctx;
  };
  const seed = async (ctx: ManagerContext): Promise<void> => {
    await ctx.entityManager.createEntities([
      { name: 'A', entityType: 'locked', observations: ['a'] } as Entity,
      { name: 'B', entityType: 'doc', observations: ['b'] } as Entity,
      { name: 'C', entityType: 'doc', observations: ['c'] } as Entity,
    ]);
    await ctx.relationManager.createRelations([{ from: 'B', to: 'C', relationType: 'r' }]);
    await ctx.relationManager.createRelations([{ from: 'A', to: 'B', relationType: 'r' }]);
  };
  const lockedHooks = (events: GovernanceAuditEvent[] = []): GovernanceHooks => ({
    canUpdate: e => e.entityType !== 'locked',
    canDelete: e => e.entityType !== 'locked',
    audit: event => { events.push(event); },
  });

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-batch-write-gov-'));
  });
  afterAll(async () => {
    for (const ctx of contexts) await ctx.close();
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 25 });
  });

  // [label, operation, text that the refusal names]
  const refused: Array<[string, Op, string]> = [
    ['an update of a locked entity', w => { w.updateEntity('A', { importance: 3 }); }, 'update'],
    ['a delete of a locked entity', w => { w.deleteEntity('A'); }, 'delet'],
    ['a relation create to a locked entity', w => { w.createRelation({ from: 'C', to: 'A', relationType: 'x' }); }, 'update'],
    ['a relation delete from a locked entity', w => { w.deleteRelation('A', 'B', 'r'); }, 'update'],
  ];

  it.each(refused)('a BatchTransaction refuses %s, stores nothing and audits nothing', async (_label, op, verb) => {
    const ctx = fresh();
    await seed(ctx);
    const before = await ctx.storage.loadGraph();
    const events: GovernanceAuditEvent[] = [];
    const batch = new BatchTransaction(ctx.storage).setGovernanceHooks(lockedHooks(events));
    batch.updateEntity('B', { importance: 2 });
    op(batch);
    const result = await batch.execute();
    expect(result.success).toBe(false);
    expect(result.failedOperationIndex).toBe(1);
    expect(result.error).toMatch(new RegExp(`Governance policy blocked ${verb}`));
    expect(await ctx.storage.loadGraph()).toEqual(before);
    await new Promise(r => setImmediate(r));
    expect(events).toEqual([]);
  });

  it.each(refused)('a transaction refuses %s, stores nothing and audits nothing', async (_label, op, verb) => {
    const ctx = fresh();
    await seed(ctx);
    const before = await ctx.storage.loadGraph();
    const events: GovernanceAuditEvent[] = [];
    const tm = new TransactionManager(ctx.storage);
    tm.setGovernanceHooks(lockedHooks(events));
    tm.begin();
    tm.updateEntity('B', { importance: 2 });
    op(tm);
    const result = await tm.commit();
    expect(result.success).toBe(false);
    expect(result.error).toMatch(new RegExp(`Governance policy blocked ${verb}`));
    expect(await ctx.storage.loadGraph()).toEqual(before);
    await new Promise(r => setImmediate(r));
    expect(events).toEqual([]);
  });

  it('a BatchTransaction refuses an observation change of a locked entity', async () => {
    const ctx = fresh();
    await seed(ctx);
    for (const add of [true, false]) {
      const batch = new BatchTransaction(ctx.storage).setGovernanceHooks(lockedHooks());
      if (add) batch.addObservations('A', ['new']); else batch.deleteObservations('A', ['a']);
      const result = await batch.execute();
      expect(result.success).toBe(false);
      expect(result.error).toContain('Governance policy blocked update of entity "A"');
    }
    expect((await ctx.storage.loadGraph()).entities.find(e => e.name === 'A')?.observations).toEqual(['a']);
  });

  it('canUpdate receives the entity before the change and the patch of the operation', async () => {
    const ctx = fresh();
    await seed(ctx);
    const calls: Array<[string, unknown, unknown]> = [];
    const batch = new BatchTransaction(ctx.storage).setGovernanceHooks({
      canUpdate: (e, updates) => { calls.push([e.name, e.importance, updates]); return true; },
    });
    batch.updateEntity('B', { importance: 7 });
    batch.addObservations('C', ['more']);
    expect((await batch.execute()).success).toBe(true);
    expect(calls).toEqual([['B', undefined, { importance: 7 }], ['C', undefined, { observations: ['c', 'more'] }]]);
  });

  it('with stopOnError false, a refused operation fails alone and the allowed ones are stored and audited', async () => {
    const ctx = fresh();
    await seed(ctx);
    const events: GovernanceAuditEvent[] = [];
    const batch = new BatchTransaction(ctx.storage).setGovernanceHooks(lockedHooks(events));
    batch.deleteEntity('A');
    batch.updateEntity('B', { importance: 2 });
    const result = await batch.execute({ stopOnError: false });
    expect(result.operationResults?.map(r => r.success)).toEqual([false, true]);
    const graph = await ctx.storage.loadGraph();
    expect(graph.entities.map(e => e.name)).toEqual(['A', 'B', 'C']);
    expect(graph.entities.find(e => e.name === 'B')?.importance).toBe(2);
    await new Promise(r => setImmediate(r));
    expect(events.map(e => [e.operation, e.entityName])).toEqual([['update', 'B']]);
  });

  it('a committed batch and a committed transaction send one audit event per operation, after the save', async () => {
    for (const kind of ['batch', 'transaction'] as const) {
      const ctx = fresh();
      await seed(ctx);
      const events: GovernanceAuditEvent[] = [];
      const hooks: GovernanceHooks = {
        audit: async event => {
          // The event comes after the write: the storage already holds the change.
          const graph = await ctx.storage.loadGraph();
          if (event.operation === 'create') expect(graph.entities.some(e => e.name === event.entityName)).toBe(true);
          if (event.operation === 'delete') expect(graph.entities.some(e => e.name === event.entityName)).toBe(false);
          events.push(event);
        },
      };
      if (kind === 'batch') {
        const batch = new BatchTransaction(ctx.storage).setGovernanceHooks(hooks);
        batch.createEntity({ name: 'D', entityType: 'doc', observations: [] });
        batch.updateEntity('B', { importance: 4 });
        batch.deleteEntity('C');
        expect((await batch.execute()).success).toBe(true);
      } else {
        const tm = new TransactionManager(ctx.storage);
        tm.setGovernanceHooks(hooks);
        tm.begin();
        tm.createEntity({ name: 'D', entityType: 'doc', observations: [] });
        tm.updateEntity('B', { importance: 4 });
        tm.deleteEntity('C');
        expect((await tm.commit()).success).toBe(true);
      }
      await new Promise(r => setTimeout(r, 20));
      expect(events.map(e => [e.operation, e.entityName])).toEqual([['create', 'D'], ['update', 'B'], ['delete', 'C']]);
      expect(events[1].before).toMatchObject({ name: 'B' });
      expect(events[1].after).toMatchObject({ name: 'B', importance: 4 });
      expect(events[2].before).toMatchObject({ name: 'C' });
    }
  });

  it('a transaction that rolls back after its save sends no audit event', async () => {
    const ctx = fresh();
    await seed(ctx);
    const before = await ctx.storage.loadGraph();
    const events: GovernanceAuditEvent[] = [];
    const tm = new TransactionManager(ctx.storage);
    tm.setGovernanceHooks({ audit: event => { events.push(event); } });
    tm.begin();
    tm.updateEntity('B', { importance: 4 });
    // Each progress report sees a clock 1 s later, so the throttle lets the 'graph saved' report through.
    let clock = Date.now();
    const now = vi.spyOn(Date, 'now').mockImplementation(() => (clock += 1000));
    try {
      const result = await tm.commit({
        onProgress: p => { if (p.percentage === 95) throw new Error('progress sink failed'); },
      });
      expect(result.success).toBe(false);
    } finally {
      now.mockRestore();
    }
    expect(await ctx.storage.loadGraph()).toEqual(before);
    await new Promise(r => setTimeout(r, 20));
    expect(events).toEqual([]);
  });

  describe('ctx.batch with governance enabled', () => {
    let saved: string | undefined;
    beforeEach(() => { saved = process.env.MEMORY_GOVERNANCE_ENABLED; });
    afterEach(() => {
      if (saved === undefined) delete process.env.MEMORY_GOVERNANCE_ENABLED;
      else process.env.MEMORY_GOVERNANCE_ENABLED = saved;
    });

    it('refuses an update and a delete that the policy refuses, and records the allowed writes in the audit log', async () => {
      process.env.MEMORY_GOVERNANCE_ENABLED = 'true';
      const ctx = fresh();
      await seed(ctx);
      ctx.governanceManager.setPolicy({ canUpdate: e => e.entityType !== 'locked', canDelete: e => e.entityType !== 'locked' });
      expect((await ctx.batch(b => { b.updateEntity('A', { importance: 1 }); })).success).toBe(false);
      expect((await ctx.batch(b => { b.deleteEntity('A'); })).success).toBe(false);
      expect((await ctx.batch(b => { b.updateEntity('B', { importance: 1 }); })).success).toBe(true);
      await new Promise(r => setTimeout(r, 50));
      const entries = await ctx.auditLog.query({ entityName: 'B' });
      expect(entries.some(e => e.operation === 'update')).toBe(true);
    });
  });
});
