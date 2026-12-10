import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import type { Entity } from '../../../src/types/index.js';

const ISO = '2026-01-02T03:04:05.000Z';
const prospective = (extra: Record<string, unknown> = {}): Entity => ({
  name: 'P', entityType: 'prospective', observations: ['remember'], createdAt: ISO, lastModified: ISO,
  trigger: { kind: 'time', at: ISO }, action: { kind: 'note', text: 'do it' },
  lifecycle: { status: 'pending', fireCount: 0 }, maxFireCount: 2, cancelOnEvent: { keywords: ['stop'] },
  ...extra,
} as unknown as Entity);

describe('prospective fields through EntityManager and IOManager', () => {
  let tmpDir: string;
  let ctx: ManagerContext;
  const stored = async (): Promise<Record<string, unknown>> =>
    (await ctx.storage.loadGraph()).entities.find(e => e.name === 'P') as unknown as Record<string, unknown>;

  beforeEach(async () => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-prospective-'));
    ctx = new ManagerContext(path.join(tmpDir, 'memory.jsonl'));
    await ctx.storage.saveGraph({ entities: [prospective()], relations: [] });
  });
  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('updateEntity sets trigger, action, lifecycle, maxFireCount and cancelOnEvent', async () => {
    const patch = {
      trigger: { kind: 'time', at: '2027-01-01T00:00:00.000Z' }, action: { kind: 'note', text: 'later' },
      lifecycle: { status: 'fired', fireCount: 1 }, maxFireCount: 5, cancelOnEvent: { keywords: ['halt'] },
    };
    await ctx.entityManager.updateEntity('P', patch as Partial<Entity>);
    const out = await stored();
    for (const [key, value] of Object.entries(patch)) expect(out[key], key).toEqual(value);
  });

  it('batchUpdate sets the same fields', async () => {
    await ctx.entityManager.batchUpdate([{ name: 'P', updates: { maxFireCount: 7, lifecycle: { status: 'expired', fireCount: 7 } } as Partial<Entity> }]);
    const out = await stored();
    expect(out.maxFireCount).toBe(7);
    expect(out.lifecycle).toEqual({ status: 'expired', fireCount: 7 });
  });

  it('updateEntity refuses a maxFireCount that is not a positive integer', async () => {
    await expect(ctx.entityManager.updateEntity('P', { maxFireCount: 0 } as Partial<Entity>)).rejects.toThrow(/Invalid update data/);
    await expect(ctx.entityManager.updateEntity('P', { maxFireCount: 1.5 } as Partial<Entity>)).rejects.toThrow(/Invalid update data/);
  });

  it('an update of another field keeps the prospective fields', async () => {
    await ctx.entityManager.updateEntity('P', { importance: 3 });
    const out = await stored();
    expect(out.maxFireCount).toBe(2);
    expect(out.trigger).toEqual({ kind: 'time', at: ISO });
  });

  it('createEntities accepts the fields that the storage persists', async () => {
    await ctx.entityManager.createEntities([{ ...prospective({ maxFireCount: 4 }), name: 'Q' } as Entity]);
    const q = (await ctx.storage.loadGraph()).entities.find(e => e.name === 'Q') as unknown as Record<string, unknown>;
    expect(q.maxFireCount).toBe(4);
    expect(q.cancelOnEvent).toEqual({ keywords: ['stop'] });
  });

  it('JSON import: "replace" copies every field, "merge" keeps the existing fields except observations, tags and importance', async () => {
    const incoming = prospective({ maxFireCount: 9, observations: ['remember', 'new'] });
    const json = JSON.stringify({ entities: [incoming], relations: [] });
    await ctx.ioManager.importGraph('json', json, 'merge');
    let out = await stored();
    expect(out.observations).toEqual(['remember', 'new']);
    expect(out.maxFireCount).toBe(2);
    await ctx.ioManager.importGraph('json', json, 'replace');
    out = await stored();
    expect(out.maxFireCount).toBe(9);
  });
});
