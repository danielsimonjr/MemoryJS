import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { TransactionManager } from '../../../src/core/TransactionManager.js';
import { ValidationError } from '../../../src/utils/errors.js';
import type { Entity } from '../../../src/types/index.js';

// A create in `ctx.batch()` or in a transaction goes through the create schema, as `EntityManager.createEntities`
// does, so a blank name or an invalid trigger or lifecycle cannot reach storage by this route.
describe('batch and transaction creates use the create schema', () => {
  let tmpDir: string;
  let counter = 0;
  const fresh = (): ManagerContext => new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));
  const at = '2026-01-02T03:04:05.000Z';
  const intention = { entityType: 'prospective', observations: ['o'], memoryType: 'prospective',
    trigger: { kind: 'event', condition: { text: 'go' } }, action: { kind: 'inject-context' }, lifecycle: { status: 'pending', fireCount: 0 } };
  const entity = (fields: Record<string, unknown>): Omit<Entity, 'createdAt' | 'lastModified'> =>
    ({ name: 'e', entityType: 't', observations: [], ...fields }) as unknown as Omit<Entity, 'createdAt' | 'lastModified'>;

  // [label, entity, text that the refusal names]
  const invalid: Array<[string, Record<string, unknown>, string]> = [
    ['a name of white space only', { name: '  ' }, 'name: Entity name cannot be empty'],
    ['an empty name', { name: '' }, 'name: Entity name cannot be empty'],
    ['a blank entity type', { entityType: ' \t ' }, 'entityType: Entity type cannot be empty'],
    ['an empty observation', { observations: [''] }, 'observations.0: Observation cannot be empty'],
    ['a blank tag', { tags: ['ok', ' '] }, 'tags.1: Tag cannot be empty'],
    ['an importance above 10', { importance: 11 }, 'importance: '],
    ['a key that the schema does not list', { isAdmin: true }, 'isAdmin'],
    ['a trigger of an unknown kind', { ...intention, trigger: { kind: 'sometime' } }, 'trigger'],
    ['a time trigger without a valid date', { ...intention, trigger: { kind: 'time', at: 'later' } }, 'trigger.at'],
    ['a lifecycle of an unknown status', { ...intention, lifecycle: { status: 'bogus', fireCount: 0 } }, 'lifecycle'],
    ['a fired lifecycle with a count of 0', { ...intention, lifecycle: { status: 'fired', firedAt: at, fireCount: 0 } }, 'lifecycle.fireCount'],
    ['a pending lifecycle at its cap', { ...intention, lifecycle: { status: 'pending', fireCount: 2 }, maxFireCount: 2 }, 'lifecycle.fireCount: fireCount contradicts maxFireCount'],
    ['a cap of 0', { ...intention, maxFireCount: 0 }, 'maxFireCount'],
  ];

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-batch-create-'));
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  describe.each(invalid)('%s', (_label, fields, named) => {
    it('is refused by createEntities (the reference)', async () => {
      const error = await fresh().entityManager.createEntities([entity(fields) as Entity]).catch((e: unknown) => e);
      expect(error).toBeInstanceOf(ValidationError);
    });

    it('is refused by ctx.batch, with the reason in the result and nothing stored', async () => {
      const ctx = fresh();
      const result = await ctx.batch(b => { b.createEntity(entity(fields)); });
      expect(result.success).toBe(false);
      expect(result.failedOperationIndex).toBe(0);
      expect(result.entitiesCreated).toBe(0);
      expect(result.error).toContain(named);
      expect((await ctx.storage.loadGraph()).entities).toHaveLength(0);
    });

    it('is refused by a transaction commit, with the reason in the result and nothing stored', async () => {
      const ctx = fresh();
      const tm = new TransactionManager(ctx.storage);
      tm.begin();
      tm.createEntity(entity(fields));
      const result = await tm.commit();
      expect(result.success).toBe(false);
      expect(result.error).toContain(named);
      expect((await ctx.storage.loadGraph()).entities).toHaveLength(0);
    });
  });

  it('refuses the invalid create alone under stopOnError false, and with validateBeforeExecute false', async () => {
    for (const options of [{ stopOnError: false }, { stopOnError: false, validateBeforeExecute: false }, { validateBeforeExecute: false }]) {
      const ctx = fresh();
      const result = await ctx.batch(b => {
        b.createEntity(entity({ name: 'good-1' }));
        b.createEntity(entity({ name: '  ' }));
        b.createEntity(entity({ name: 'good-2' }));
      }, options);
      expect(result.success).toBe(false);
      expect(result.failedOperationIndex).toBe(1);
      const names = (await ctx.storage.loadGraph()).entities.map(e => e.name);
      expect(names, JSON.stringify(options)).toEqual(options.stopOnError === false ? ['good-1', 'good-2'] : []);
    }
  });

  it('does not save the earlier creates of a batch with an invalid create (stopOnError default)', async () => {
    const ctx = fresh();
    const result = await ctx.batch(b => {
      b.createEntity(entity({ name: 'good' }));
      b.createEntity(entity({ name: ' ' }));
    });
    expect(result.success).toBe(false);
    expect((await ctx.storage.loadGraph()).entities).toHaveLength(0);
  });

  it('still creates a valid intention and a plain entity, and stores the fields as given', async () => {
    const ctx = fresh();
    const result = await ctx.batch(b => {
      b.createEntity(entity({ name: 'plain', tags: ['a'], importance: 5 }));
      b.createEntity(entity({ ...intention, name: 'intent', maxFireCount: 3 }));
    });
    expect(result.success).toBe(true);
    expect(result.entitiesCreated).toBe(2);
    const stored = (await ctx.storage.loadGraph()).entities as unknown as Array<Record<string, unknown>>;
    expect(stored.map(e => e.name)).toEqual(['plain', 'intent']);
    expect(stored[1].lifecycle).toEqual({ status: 'pending', fireCount: 0 });
    expect(stored[1].maxFireCount).toBe(3);
  });

  it('a batch update still leaves the prospective fields as they are (covered in batch-prospective-fields.test.ts)', async () => {
    const ctx = fresh();
    await ctx.batch(b => { b.createEntity(entity({ ...intention, name: 'intent', maxFireCount: 3 })); });
    await ctx.batch(b => { b.updateEntity('intent', { lifecycle: { status: 'cancelled', cancelledAt: at, fireCount: 0 }, maxFireCount: 9, importance: 7 } as never); });
    const stored = (await ctx.storage.loadGraph()).entities[0] as unknown as Record<string, unknown>;
    expect(stored.lifecycle).toEqual({ status: 'pending', fireCount: 0 });
    expect(stored.maxFireCount).toBe(3);
    expect(stored.importance).toBe(7);
  });
});
