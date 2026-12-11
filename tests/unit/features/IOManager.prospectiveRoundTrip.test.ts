import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { SQLiteStorage } from '../../../src/core/SQLiteStorage.js';
import { CreateEntitySchema } from '../../../src/utils/schemas.js';
import { ValidationError } from '../../../src/utils/errors.js';
import type { Entity } from '../../../src/types/index.js';

// The state of an intention that ProspectiveMemoryManager writes goes through the create schema, the JSON export and
// the JSON import unchanged. The states come from the real manager, one scenario for each way it writes a lifecycle.
describe('prospective intentions: every state that the manager writes round-trips', () => {
  let tmpDir: string;
  let counter = 0;
  const fresh = (): ManagerContext => new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));
  const soon = (): Date => new Date(Date.now() + 3_600_000);
  const farFuture = (): Date => new Date(Date.now() + 400 * 86_400_000);

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-prospective-rt-'));
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  type Scenario = [label: string, expected: { status: string; fireCount: number; maxFireCount?: number }, run: (ctx: ManagerContext) => Promise<string>];
  const scenarios: Scenario[] = [
    ['a new recurring intention', { status: 'pending', fireCount: 0, maxFireCount: 2 }, async ctx => {
      return (await ctx.prospectiveMemory.scheduleOnEvent('x', { text: 'go' }, { maxFireCount: 2 })).name;
    }],
    ['a recurring intention that fired once, below its cap', { status: 'pending', fireCount: 1, maxFireCount: 2 }, async ctx => {
      const made = await ctx.prospectiveMemory.scheduleOnEvent('x', { text: 'go' }, { maxFireCount: 2 });
      await ctx.prospectiveMemory.onObservation('go now', {});
      return made.name;
    }],
    ['a recurring intention that reached its cap', { status: 'expired', fireCount: 2, maxFireCount: 2 }, async ctx => {
      const made = await ctx.prospectiveMemory.scheduleOnEvent('x', { text: 'go' }, { maxFireCount: 2 });
      await ctx.prospectiveMemory.onObservation('go now', {});
      await ctx.prospectiveMemory.onObservation('go again', {});
      return made.name;
    }],
    ['an intention with a cap of 1 that fired', { status: 'expired', fireCount: 1, maxFireCount: 1 }, async ctx => {
      const at = soon();
      const made = await ctx.prospectiveMemory.scheduleAt('x', at, { maxFireCount: 1 });
      await ctx.prospectiveMemory.tick(new Date(at.getTime() + 1000));
      return made.name;
    }],
    ['a time intention that fired below its cap', { status: 'fired', fireCount: 1, maxFireCount: 3 }, async ctx => {
      const at = soon();
      const made = await ctx.prospectiveMemory.scheduleAt('x', at, { maxFireCount: 3 });
      await ctx.prospectiveMemory.tick(new Date(at.getTime() + 1000));
      return made.name;
    }],
    ['a time intention that fired and has no cap', { status: 'fired', fireCount: 1 }, async ctx => {
      const at = soon();
      const made = await ctx.prospectiveMemory.scheduleAt('x', at);
      await ctx.prospectiveMemory.tick(new Date(at.getTime() + 1000));
      return made.name;
    }],
    ['a cancelled intention', { status: 'cancelled', fireCount: 0, maxFireCount: 3 }, async ctx => {
      const made = await ctx.prospectiveMemory.scheduleAt('x', soon(), { maxFireCount: 3 });
      await ctx.prospectiveMemory.cancel(made.name);
      return made.name;
    }],
    ['a recurring intention cancelled after two fires, one below its cap', { status: 'cancelled', fireCount: 2, maxFireCount: 3 }, async ctx => {
      const made = await ctx.prospectiveMemory.scheduleOnEvent('x', { text: 'go' }, { maxFireCount: 3 });
      await ctx.prospectiveMemory.onObservation('go now', {});
      await ctx.prospectiveMemory.onObservation('go again', {});
      await ctx.prospectiveMemory.cancel(made.name);
      return made.name;
    }],
    ['a recurring intention that fired once and then ran out of time', { status: 'expired', fireCount: 1, maxFireCount: 3 }, async ctx => {
      const made = await ctx.prospectiveMemory.scheduleOnEvent('x', { text: 'go' }, { maxFireCount: 3 });
      await ctx.prospectiveMemory.onObservation('go now', {});
      await ctx.prospectiveMemory.expireOverdue(farFuture());
      return made.name;
    }],
    ['an intention without a cap that ran out of time', { status: 'expired', fireCount: 0 }, async ctx => {
      const made = await ctx.prospectiveMemory.scheduleAt('x', soon());
      await ctx.prospectiveMemory.expireOverdue(farFuture());
      return made.name;
    }],
  ];

  // The stored entity also holds fields that the create schema does not list (`sessionId`, `expiresAt`); `createEntities` is given the listed ones.
  const createFields = (entity: Entity): Record<string, unknown> => {
    const known = new Set(Object.keys(CreateEntitySchema.shape));
    return Object.fromEntries(Object.entries(entity).filter(([key]) => known.has(key)));
  };

  const store = async (run: (ctx: ManagerContext) => Promise<string>): Promise<Entity> => {
    const ctx = fresh();
    const name = await run(ctx);
    return (await ctx.storage.loadGraph()).entities.find(e => e.name === name)!;
  };

  it.each(scenarios)('%s is the state that the scenario meant', async (_label, expected, run) => {
    const stored = await store(run) as unknown as { lifecycle: { status: string; fireCount: number }; maxFireCount?: number };
    expect(stored.lifecycle).toMatchObject({ status: expected.status, fireCount: expected.fireCount });
    expect(stored.maxFireCount).toBe(expected.maxFireCount);
  });

  it.each(scenarios)('%s passes the create schema', async (_label, _expected, run) => {
    const result = CreateEntitySchema.safeParse(createFields(await store(run)));
    expect(result.success, JSON.stringify(result.success ? '' : result.error.issues)).toBe(true);
  });

  it.each(scenarios)('%s is accepted by createEntities', async (_label, _expected, run) => {
    const stored = await store(run);
    const created = await fresh().entityManager.createEntities([createFields(stored) as unknown as Entity]);
    expect(created).toHaveLength(1);
  });

  it.each(scenarios)('%s survives a JSONL reload and a SQLite write and reload with the same state', async (_label, _expected, run) => {
    const source = fresh();
    const name = await run(source);
    const before = (await source.storage.loadGraph()).entities.find(e => e.name === name)!;
    const jsonl = new GraphStorage((source.storage as GraphStorage).getFilePath());
    const reloaded = (await jsonl.loadGraph()).entities.find(e => e.name === name) as unknown as Record<string, unknown>;
    expect(reloaded.lifecycle).toEqual((before as unknown as Record<string, unknown>).lifecycle);
    const dbPath = path.join(tmpDir, `p-${counter++}.db`);
    const sqlite = new SQLiteStorage(dbPath);
    await sqlite.appendEntity(before);
    sqlite.close();
    const again = new SQLiteStorage(dbPath);
    const stored = (await again.loadGraph()).entities.find(e => e.name === name) as unknown as Record<string, unknown>;
    again.close();
    expect(stored.lifecycle).toEqual((before as unknown as Record<string, unknown>).lifecycle);
    expect(stored.maxFireCount).toEqual((before as unknown as Record<string, unknown>).maxFireCount);
  });

  it.each(scenarios)('%s survives a JSON export and import with the same state', async (_label, _expected, run) => {
    const source = fresh();
    const name = await run(source);
    const json = source.ioManager.exportGraph(await source.storage.loadGraph(), 'json');
    const target = fresh();
    const result = await target.ioManager.importGraph('json', json);
    expect(result.errors).toEqual([]);
    expect(result.entitiesAdded).toBe(1);
    const before = (await source.storage.loadGraph()).entities.find(e => e.name === name) as unknown as Record<string, unknown>;
    const after = (await target.storage.loadGraph()).entities.find(e => e.name === name) as unknown as Record<string, unknown>;
    expect(after.lifecycle).toEqual(before.lifecycle);
    expect(after.maxFireCount).toEqual(before.maxFireCount);
  });

  describe('a state that the manager can never write is refused', () => {
    const at = '2026-01-02T03:04:05.000Z';
    const base = { name: 'p', entityType: 'prospective', observations: [], trigger: { kind: 'event', condition: { text: 'go' } }, action: { kind: 'inject-context' } };
    const contradictions: Array<[string, unknown, number]> = [
      ['a pending intention at its cap', { status: 'pending', fireCount: 2 }, 2],
      ['a pending intention above its cap', { status: 'pending', fireCount: 5 }, 2],
      ['a fired intention above its cap', { status: 'fired', firedAt: at, fireCount: 9 }, 2],
      ['an expired intention above its cap', { status: 'expired', fireCount: 3, expiredAt: at }, 2],
    ];

    it.each(contradictions)('the JSON import drops %s and names the field', async (_label, lifecycle, maxFireCount) => {
      const json = JSON.stringify({ entities: [{ ...base, lifecycle, maxFireCount }, { name: 'ok', entityType: 't', observations: [] }], relations: [] });
      const ctx = fresh();
      const result = await ctx.ioManager.importGraph('json', json);
      expect(result.entitiesAdded).toBe(1);
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0]).toMatch(/^Entity "p": lifecycle\.fireCount: fireCount contradicts maxFireCount/);
      expect((await ctx.storage.loadGraph()).entities.map(e => e.name)).toEqual(['ok']);
    });

    it.each(contradictions)('createEntities refuses %s', async (_label, lifecycle, maxFireCount) => {
      const ctx = fresh();
      const error = await ctx.entityManager.createEntities([{ ...base, lifecycle, maxFireCount } as unknown as Entity]).catch((e: unknown) => e);
      expect(error).toBeInstanceOf(ValidationError);
      expect((error as ValidationError).errors.join('\n')).toMatch(/lifecycle\.fireCount: fireCount contradicts maxFireCount/);
      expect((await ctx.storage.loadGraph()).entities).toHaveLength(0);
    });

    it('the JSON import still reads an entity that has a count and no cap, or a cap and no lifecycle', async () => {
      const json = JSON.stringify({
        entities: [
          { ...base, name: 'nocap', lifecycle: { status: 'pending', fireCount: 40 } },
          { ...base, name: 'nolife', maxFireCount: 2 },
        ],
        relations: [],
      });
      const result = await fresh().ioManager.importGraph('json', json);
      expect(result.errors).toEqual([]);
      expect(result.entitiesAdded).toBe(2);
    });
  });
});
