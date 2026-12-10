import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import type { Entity } from '../../../src/types/index.js';

// ProspectiveMemoryManager is the only writer of an intention's state machine. The generic update API strips the
// fields trigger, action, lifecycle, maxFireCount and cancelOnEvent (as before), the create path and the JSON
// importer validate them, and `replace` is the restore path.
describe.each(['jsonl', 'sqlite'] as const)('prospective fields on the %s backend', backend => {
  let tmpDir: string;
  const contexts: ManagerContext[] = [];
  let counter = 0;
  const fresh = (): ManagerContext => {
    const file = path.join(tmpDir, `memory-${counter++}.${backend === 'jsonl' ? 'jsonl' : 'db'}`);
    const ctx = new ManagerContext({ storagePath: file, storageType: backend });
    contexts.push(ctx);
    return ctx;
  };
  const intentions = async (ctx: ManagerContext): Promise<Record<string, any>[]> =>
    (await ctx.storage.loadGraph()).entities.filter(e => e.entityType === 'prospective') as unknown as Record<string, any>[];
  const future = (): Date => new Date(Date.now() + 3_600_000);

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `mjs-prospective-${backend}-`));
  });
  afterAll(async () => {
    for (const ctx of contexts) await (ctx.storage as { close?: () => Promise<void> | void }).close?.();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('updateEntity cannot revive a cancelled intention', async () => {
    const ctx = fresh();
    const made = await ctx.prospectiveMemory.scheduleAt('remind', future());
    await ctx.prospectiveMemory.cancel(made.name);
    expect(await ctx.prospectiveMemory.getPending()).toHaveLength(0);

    await ctx.entityManager.updateEntity(made.name, { lifecycle: { status: 'pending', fireCount: 0 }, importance: 7 } as never);
    const [stored] = await intentions(ctx);
    expect(stored.lifecycle.status).toBe('cancelled');
    expect(stored.importance).toBe(7);
    expect(await ctx.prospectiveMemory.getPending()).toHaveLength(0);
  });

  it('batchUpdate cannot change the lifecycle, the trigger, the action, the cap or the cancel condition either', async () => {
    const ctx = fresh();
    const made = await ctx.prospectiveMemory.scheduleAt('remind', future(), { maxFireCount: 3, cancelOnEvent: { text: 'stop' } });
    await ctx.entityManager.batchUpdate([{
      name: made.name,
      updates: {
        lifecycle: { status: 'fired', firedAt: new Date().toISOString(), fireCount: 1 },
        trigger: { kind: 'time', at: 42 }, action: { kind: 'invoke', procedureId: 'p' }, maxFireCount: 9, cancelOnEvent: { text: 'go' },
      } as never,
    }]);
    const [stored] = await intentions(ctx);
    expect(stored.lifecycle).toEqual(made.lifecycle);
    expect(stored.trigger).toEqual(made.trigger);
    expect(stored.action).toEqual(made.action);
    expect(stored.maxFireCount).toBe(3);
    expect(stored.cancelOnEvent).toEqual({ text: 'stop' });
  });

  it('createEntities accepts a valid intention and refuses an invalid trigger, lifecycle, cap or condition', async () => {
    const ctx = fresh();
    const base = { entityType: 'prospective', observations: ['o'], memoryType: 'prospective' as const };
    const good = {
      ...base, name: 'good', trigger: { kind: 'time', at: new Date().toISOString() }, action: { kind: 'inject-context' },
      lifecycle: { status: 'pending', fireCount: 0 }, maxFireCount: 2, cancelOnEvent: { text: 'x' },
    };
    await expect(ctx.entityManager.createEntities([good as never])).resolves.toHaveLength(1);
    const bad: Record<string, unknown>[] = [
      { ...good, name: 'b1', trigger: { kind: 'time', at: 42 } },
      { ...good, name: 'b2', trigger: { kind: 'nope' } },
      { ...good, name: 'b3', lifecycle: { status: 'bogus', fireCount: 0 } },
      { ...good, name: 'b4', lifecycle: { status: 'pending', fireCount: 0, firedAt: 'not a date' } },
      { ...good, name: 'b5', maxFireCount: 0 },
      { ...good, name: 'b6', cancelOnEvent: {} },
      { ...good, name: 'b7', action: { kind: 'invoke' } },
    ];
    for (const entity of bad) await expect(ctx.entityManager.createEntities([entity as never]), String(entity.name)).rejects.toThrow();
  });

  it('the JSON import refuses an invalid trigger or lifecycle and names the entity', async () => {
    const ctx = fresh();
    const entity = { name: 'Bad', entityType: 'prospective', observations: [], memoryType: 'prospective' };
    const text = JSON.stringify({
      entities: [{ ...entity, trigger: { kind: 'time', at: 42 } }, { ...entity, name: 'Bad2', lifecycle: { status: 'bogus' } }],
      relations: [],
    });
    const result = await ctx.ioManager.importGraph('json', text);
    expect(result.entitiesAdded).toBe(0);
    expect(result.errors.join('\n')).toMatch(/Entity "Bad"/);
    expect(result.errors.join('\n')).toMatch(/Entity "Bad2"/);
  });

  it('keeps a scheduled, a fired and a cancelled intention through a JSON export and import', async () => {
    const source = fresh();
    const scheduled = await source.prospectiveMemory.scheduleAt('scheduled', new Date(Date.now() + 86_400_000), { maxFireCount: 2 });
    const fired = await source.prospectiveMemory.scheduleAt('fired', future());
    const cancelled = await source.prospectiveMemory.scheduleOnEvent('cancelled', { text: 'never' }, { cancelOnEvent: { text: 'stop' } });
    await source.prospectiveMemory.tick(new Date(Date.now() + 7_200_000));
    await source.prospectiveMemory.cancel(cancelled.name);
    const before = await intentions(source);
    const status = (name: string) => before.find(e => e.name === name)?.lifecycle.status;
    expect([status(scheduled.name), status(fired.name), status(cancelled.name)]).toEqual(['pending', 'fired', 'cancelled']);

    const target = fresh();
    const result = await target.ioManager.importGraph('json', source.ioManager.exportGraph(await source.storage.loadGraph(), 'json'));
    expect(result.errors).toEqual([]);
    const after = await intentions(target);
    for (const e of before) {
      const got = after.find(x => x.name === e.name);
      expect(got?.lifecycle, e.name).toEqual(e.lifecycle);
      expect(got?.trigger, e.name).toEqual(e.trigger);
      expect(got?.action, e.name).toEqual(e.action);
      expect(got?.maxFireCount, e.name).toEqual(e.maxFireCount);
      expect(got?.cancelOnEvent, e.name).toEqual(e.cancelOnEvent);
    }
  });

  it('merge keeps the lifecycle of an existing intention, and replace restores the one in the file', async () => {
    const ctx = fresh();
    const made = await ctx.prospectiveMemory.scheduleAt('remind', future());
    await ctx.prospectiveMemory.cancel(made.name);
    const cancelled = (await ctx.storage.loadGraph()).entities.find(e => e.name === made.name) as Entity;
    const backup = JSON.stringify({
      entities: [{ ...cancelled, lifecycle: { status: 'pending', fireCount: 0 }, observations: [...cancelled.observations, 'from backup'] }],
      relations: [],
    });

    const merged = await ctx.ioManager.importGraph('json', backup, 'merge');
    expect(merged.errors).toEqual([]);
    let [stored] = await intentions(ctx);
    expect(stored.lifecycle.status).toBe('cancelled');
    expect(stored.observations).toContain('from backup');

    const replaced = await ctx.ioManager.importGraph('json', backup, 'replace');
    expect(replaced.errors).toEqual([]);
    [stored] = await intentions(ctx);
    expect(stored.lifecycle).toEqual({ status: 'pending', fireCount: 0 });
    expect(await ctx.prospectiveMemory.getPending()).toHaveLength(1);
  });
});
