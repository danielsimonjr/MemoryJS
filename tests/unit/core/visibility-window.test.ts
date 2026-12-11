import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { governStorage } from '../../../src/core/governedStorage.js';
import { VisibilityResolver } from '../../../src/agent/VisibilityResolver.js';
import { logger } from '../../../src/utils/logger.js';
import type { Entity } from '../../../src/types/index.js';
import type { AgentEntity } from '../../../src/types/agent-memory.js';

// A refusal names the window field in its message or in its issue list.
const namesTheWindow = (e: unknown): boolean =>
  /visible(From|Until)/.test(`${(e as Error).message} ${JSON.stringify((e as { errors?: unknown }).errors ?? '')}`);

const FROM = '2026-01-01T00:00:00.000Z';
const UNTIL = '2027-01-01T00:00:00.000Z';
const BAD: Array<[string, Record<string, string>]> = [
  ['a garbage visibleUntil', { visibleUntil: 'not a date' }],
  ['a garbage visibleFrom', { visibleFrom: '2026-13-45' }],
  ['a date with an offset', { visibleUntil: '2027-01-01T00:00:00+02:00' }],
  ['visibleFrom later than visibleUntil', { visibleFrom: UNTIL, visibleUntil: FROM }],
];

// Every write path refuses a visibility window that VisibilityResolver could misread.
describe.each(['jsonl', 'sqlite'] as const)('visibility window on the %s backend', backend => {
  let tmpDir: string;
  let counter = 0;
  const contexts: ManagerContext[] = [];
  const fresh = (): ManagerContext => {
    const ctx = new ManagerContext({ storagePath: path.join(tmpDir, `w-${counter++}.${backend === 'jsonl' ? 'jsonl' : 'db'}`), storageType: backend });
    contexts.push(ctx);
    return ctx;
  };
  beforeAll(() => { tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `memoryjs-window-${backend}-`)); });
  afterAll(async () => {
    for (const ctx of contexts) {
      await ctx.flushAudits();
      await (ctx.storage as { close?: () => Promise<void> | void }).close?.();
    }
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 25 });
  });
  const entity = (name: string, extra: Record<string, string> = {}): Entity =>
    ({ name, entityType: 'memory', observations: ['x'], agentId: 'owner', visibility: 'shared', ...extra }) as unknown as Entity;

  it.each(BAD)('createEntities, ctx.batch, the JSON import and the governed view refuse %s', async (_label, window) => {
    const ctx = fresh();
    await expect(ctx.entityManager.createEntities([entity('created', window)])).rejects.toSatisfy(namesTheWindow);
    const batch = await ctx.batch(b => { b.createEntity(entity('batched', window)); }).catch((e: Error) => ({ success: false, error: e.message }));
    expect(batch.success).toBe(false);
    const imported = await ctx.ioManager.importGraph('json', JSON.stringify({ entities: [entity('imported', window)], relations: [] }));
    expect(imported.errors.join(' ')).toMatch(/visib/i);
    await expect(governStorage(ctx.storage, () => undefined).appendEntity(entity('appended', window))).rejects.toSatisfy(namesTheWindow);
    for (const name of ['created', 'batched', 'imported', 'appended']) expect(ctx.storage.getEntityByName(name)).toBeUndefined();
  });

  it.each(BAD)('updateEntity, batchUpdate, ctx.batch and the governed view refuse an update to %s', async (_label, window) => {
    const ctx = fresh();
    await ctx.entityManager.createEntities([entity('kept', { visibleFrom: FROM, visibleUntil: UNTIL })]);
    await expect(ctx.entityManager.updateEntity('kept', window as Partial<Entity>)).rejects.toSatisfy(namesTheWindow);
    await expect(ctx.entityManager.batchUpdate([{ name: 'kept', updates: window as Partial<Entity> }])).rejects.toSatisfy(namesTheWindow);
    const batch = await ctx.batch(b => { b.updateEntity('kept', window as Partial<Entity>); }).catch((e: Error) => ({ success: false, error: e.message }));
    expect(batch.success).toBe(false);
    await expect(governStorage(ctx.storage, () => undefined).updateEntity('kept', window as Partial<Entity>)).rejects.toSatisfy(namesTheWindow);
    const kept = ctx.storage.getEntityByName('kept') as unknown as Record<string, string>;
    expect([kept.visibleFrom, kept.visibleUntil]).toEqual([FROM, UNTIL]);
  });

  it('a good window is stored', async () => {
    const ctx = fresh();
    await ctx.entityManager.createEntities([entity('good', { visibleFrom: FROM, visibleUntil: UNTIL })]);
    expect((ctx.storage.getEntityByName('good') as unknown as Record<string, string>).visibleUntil).toBe(UNTIL);
  });
});

describe('VisibilityResolver reads the window as instants', () => {
  const resolver = new VisibilityResolver();
  const reader = { agentId: 'reader', role: 'r' } as never;
  const memory = (extra: Record<string, string>): AgentEntity =>
    ({ name: `m-${JSON.stringify(extra)}`, entityType: 'memory', observations: [], agentId: 'owner', visibility: 'public', ...extra }) as unknown as AgentEntity;

  it('a stored bad window fails closed for every reader but the owner, and is reported once', () => {
    const warn = vi.spyOn(logger, 'warn').mockImplementation(() => undefined);
    const bad = memory({ visibleUntil: 'not a date' });
    expect(resolver.canAccess(bad, 'reader', reader, undefined)).toBe(false);
    expect(resolver.canAccess(bad, 'reader', reader, undefined)).toBe(false);
    expect(resolver.canAccess(bad, 'owner', undefined, undefined)).toBe(true);
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });

  it('an expired window hides the memory and an open one shows it', () => {
    const now = '2026-06-01T00:00:00.000Z';
    expect(resolver.canAccess(memory({ visibleUntil: '2026-05-31T23:59:59.999Z' }), 'reader', reader, undefined, now)).toBe(false);
    expect(resolver.canAccess(memory({ visibleFrom: '2026-06-01T00:00:00.001Z' }), 'reader', reader, undefined, now)).toBe(false);
    expect(resolver.canAccess(memory({ visibleFrom: FROM, visibleUntil: UNTIL }), 'reader', reader, undefined, now)).toBe(true);
  });
});
