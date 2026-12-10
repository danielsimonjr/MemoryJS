/**
 * Stores that keep an in-memory map, on a fresh instance over a stored file.
 *
 * A first instance writes the records and goes away. A second instance calls one public method
 * before anything else, with no explicit `load()`, and must see the stored records.
 */
import { describe, it, expect, afterEach, beforeEach, vi } from 'vitest';
import { mkdirSync, readFileSync } from 'fs';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { WorkThreadManager, WORK_THREAD_ENTITY_TYPE } from '../../../src/agent/WorkThreadManager.js';
import { EntityManager } from '../../../src/core/EntityManager.js';
import { TransitionLedger } from '../../../src/core/TransitionLedger.js';
import { cleanupTempDirs, makeTempJsonlPath } from '../../helpers/tempStorage.js';

afterEach(() => cleanupTempDirs());

describe('WorkThreadManager on a fresh instance', () => {
  async function stored(): Promise<{ path: string; parent: string; child: string }> {
    const path = makeTempJsonlPath();
    const first = new WorkThreadManager(new GraphStorage(path));
    const parent = await first.create('parent');
    const child = await first.create('child', { parentId: parent.id });
    return { path, parent: parent.id, child: child.id };
  }

  it('get, list and getChildren see the stored threads', async () => {
    const { path, parent, child } = await stored();
    const fresh = new WorkThreadManager(new GraphStorage(path));
    expect(fresh.get(parent)?.title).toBe('parent');
    expect(fresh.list().map((t) => t.id).sort()).toEqual([parent, child].sort());
    expect(fresh.getChildren(parent).map((t) => t.id)).toEqual([child]);
  });

  it('claim finds a stored thread', async () => {
    const { path, parent } = await stored();
    const fresh = new WorkThreadManager(new GraphStorage(path));
    expect((await fresh.claim(parent, 'agent_1')).owner).toBe('agent_1');
  });

  it('retries the load after a failed load', async () => {
    const { path } = await stored();
    const storage = new GraphStorage(path);
    const spy = vi.spyOn(storage, 'loadGraph').mockRejectedValueOnce(new Error('disk busy'));
    const fresh = new WorkThreadManager(storage);
    await expect(fresh.create('x')).rejects.toThrow('disk busy');
    await expect(fresh.create('y')).resolves.toMatchObject({ title: 'y' });
    expect(spy).toHaveBeenCalledTimes(2);
  });

  it('rewrites a legacy thread on the first async call, also after a sync call', async () => {
    const path = makeTempJsonlPath();
    const now = new Date().toISOString();
    const legacy = { id: 'thread_legacy', title: 'old', status: 'open', createdAt: now, updatedAt: now };
    await new EntityManager(new GraphStorage(path)).createEntities([
      { name: legacy.id, entityType: WORK_THREAD_ENTITY_TYPE, observations: [JSON.stringify(legacy)] },
    ]);
    const storage = new GraphStorage(path);
    const fresh = new WorkThreadManager(storage);
    expect(fresh.get(legacy.id)?.title).toBe('old');
    await fresh.create('new');
    const observations = storage.getEntityByName(legacy.id)?.observations ?? [];
    expect(observations.some((o) => o.startsWith('{'))).toBe(false);
  });
});

describe('WorkThreadManager and TransitionLedger in segment mode', () => {
  const saved = process.env.MEMORY_STORAGE_SEGMENT_COUNT;
  beforeEach(() => { process.env.MEMORY_STORAGE_SEGMENT_COUNT = '2'; });
  afterEach(() => {
    if (saved === undefined) delete process.env.MEMORY_STORAGE_SEGMENT_COUNT;
    else process.env.MEMORY_STORAGE_SEGMENT_COUNT = saved;
  });

  it('a sync read throws StorageNotLoadedError on a cold storage, and works after ensureLoaded', async () => {
    const path = makeTempJsonlPath();
    const parent = await new WorkThreadManager(new GraphStorage(path)).create('parent');
    const storage = new GraphStorage(path);
    const fresh = new WorkThreadManager(storage);
    expect(() => fresh.get(parent.id)).toThrow(expect.objectContaining({ name: 'StorageNotLoadedError' }));
    await storage.ensureLoaded();
    expect(fresh.get(parent.id)?.title).toBe('parent');
  });

  it('an async call loads first', async () => {
    const path = makeTempJsonlPath();
    const parent = await new WorkThreadManager(new GraphStorage(path)).create('parent');
    const fresh = new WorkThreadManager(new GraphStorage(path));
    expect((await fresh.claim(parent.id, 'agent_1')).owner).toBe('agent_1');
  });
});

describe('TransitionLedger read errors', () => {
  it('a sync read wraps an fs error in StorageNotLoadedError with the cause', () => {
    const path = makeTempJsonlPath();
    mkdirSync(path.replace(/\.jsonl$/, '.ledger.jsonl'), { recursive: true });
    let caught: unknown;
    try { new TransitionLedger(path).query({}); } catch (error) { caught = error; }
    expect(caught).toEqual(expect.objectContaining({ name: 'StorageNotLoadedError' }));
    expect((caught as { cause?: unknown }).cause).toBeDefined();
  });
});

describe('TransitionLedger on a fresh instance', () => {
  async function stored(): Promise<string> {
    const path = makeTempJsonlPath();
    const first = new TransitionLedger(path);
    await first.append({ entityId: 'alice', field: 'importance', from: 5, to: 8 });
    await first.append({ entityId: 'alice', field: 'importance', from: 8, to: 5 });
    return path;
  }

  it('query, getHistory, detectRegressions and size see the stored events', async () => {
    const path = await stored();
    const fresh = new TransitionLedger(path);
    expect(fresh.query({ entityId: 'alice' })).toHaveLength(2);
    expect(fresh.getHistory('alice')).toHaveLength(2);
    expect(fresh.detectRegressions('alice')).toHaveLength(1);
    expect(fresh.size).toBe(2);
  });

  it('compact after an append keeps the stored events that are newer than the threshold', async () => {
    const path = await stored();
    const fresh = new TransitionLedger(path);
    await fresh.append({ entityId: 'bob', field: 'status', from: 'a', to: 'b' });
    // An old event on disk is older than the threshold; the stored and new events are not.
    const old = { id: 'txn_old', entityId: 'carol', field: 'f', from: 1, to: 2, timestamp: '2000-01-01T00:00:00.000Z' };
    const lines = readFileSync(path.replace(/\.jsonl$/, '.ledger.jsonl'), 'utf-8');
    const { writeFileSync } = await import('fs');
    writeFileSync(path.replace(/\.jsonl$/, '.ledger.jsonl'), JSON.stringify(old) + '\n' + lines);
    const reader = new TransitionLedger(path);
    await reader.append({ entityId: 'dave', field: 'f', from: 0, to: 1 });
    expect(await reader.compact(new Date('2001-01-01T00:00:00.000Z'))).toBe(1);
    const after = readFileSync(path.replace(/\.jsonl$/, '.ledger.jsonl'), 'utf-8').trim().split('\n');
    expect(after).toHaveLength(4);
  });
});
