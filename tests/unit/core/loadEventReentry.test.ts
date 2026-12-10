/**
 * A `graph:loaded` listener that reads the storage, a closed SQLite storage after clearCache, and a
 * cold sync read while another connection holds a write lock.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { existsSync, rmSync } from 'fs';
import { dirname } from 'path';
import { createNodeSqliteDatabaseCtor } from '../../../src/core/nodeSqliteAdapter.js';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { SQLiteStorage } from '../../../src/core/SQLiteStorage.js';
import { EntityManager } from '../../../src/core/EntityManager.js';
import type { IGraphStorage } from '../../../src/types/types.js';
import { cleanupTempDirs, makeTempJsonlPath, makeTempSqlitePath } from '../../helpers/tempStorage.js';

const closers: Array<() => void> = [];
const savedSegments = process.env.MEMORY_STORAGE_SEGMENT_COUNT;
afterEach(() => {
  for (const close of closers.splice(0)) close();
  if (savedSegments === undefined) delete process.env.MEMORY_STORAGE_SEGMENT_COUNT;
  else process.env.MEMORY_STORAGE_SEGMENT_COUNT = savedSegments;
  cleanupTempDirs();
});

async function seed(storage: IGraphStorage): Promise<void> {
  await new EntityManager(storage).createEntities([{ name: 'alpha', entityType: 't', observations: [] }]);
  (storage as { close?: () => void }).close?.();
}

/** Attach a listener that reads `alpha` on every `graph:loaded`. */
function listen(storage: IGraphStorage): { calls: number; seen: Array<string | undefined> } {
  const state = { calls: 0, seen: [] as Array<string | undefined> };
  storage.events.on('graph:loaded', () => {
    state.calls++;
    state.seen.push(storage.getEntityByName('alpha')?.name);
  });
  return state;
}

describe('a graph:loaded listener that reads the storage', () => {
  it('SQLite: one call, one pool, the read sees the record, and the directory removes after close', async () => {
    const path = makeTempSqlitePath();
    await seed(new SQLiteStorage(path));
    const s = new SQLiteStorage(path);
    const state = listen(s);
    await s.ensureLoaded();
    expect(state).toEqual({ calls: 1, seen: ['alpha'] });
    const poolSize = Number(process.env.MEMORY_SQLITE_READ_POOL_SIZE ?? 4);
    expect((s as unknown as { readPool: unknown[] }).readPool).toHaveLength(poolSize > 1 ? poolSize : 0);
    s.close();
    rmSync(dirname(path), { recursive: true, force: true });
    expect(existsSync(dirname(path))).toBe(false);
  });

  it('JSONL sync load: one call and the read sees the record', async () => {
    const path = makeTempJsonlPath();
    await seed(new GraphStorage(path));
    const s = new GraphStorage(path);
    const state = listen(s);
    expect(s.hasEntity('alpha')).toBe(true);
    expect(state).toEqual({ calls: 1, seen: ['alpha'] });
  });

  it('JSONL segment load: one call and the read sees the record', async () => {
    process.env.MEMORY_STORAGE_SEGMENT_COUNT = '2';
    const path = makeTempJsonlPath();
    await seed(new GraphStorage(path));
    const s = new GraphStorage(path);
    const state = listen(s);
    await s.ensureLoaded();
    expect(state).toEqual({ calls: 1, seen: ['alpha'] });
  });
});

describe('SQLite open rules for a sync read', () => {
  it('after close and clearCache, a sync read opens nothing', async () => {
    const path = makeTempSqlitePath();
    await seed(new SQLiteStorage(path));
    const s = new SQLiteStorage(path);
    await s.ensureLoaded();
    s.close();
    s.clearCache();
    expect(s.getEntityByName('alpha')).toBeUndefined();
    rmSync(dirname(path), { recursive: true, force: true });
    expect(existsSync(dirname(path))).toBe(false);
  });

  it('never opened, then clearCache: a sync read still opens and returns the record', async () => {
    const path = makeTempSqlitePath();
    await seed(new SQLiteStorage(path));
    const s = new SQLiteStorage(path);
    closers.push(() => s.close());
    s.clearCache();
    expect(s.getEntityByName('alpha')?.name).toBe('alpha');
  });

  it('a held write lock makes a cold sync read throw quickly, and the read works after release', async () => {
    const path = makeTempSqlitePath();
    await seed(new SQLiteStorage(path));
    // A rollback-journal database with a write held under BEGIN EXCLUSIVE: the open must wait for it.
    const holder = new (createNodeSqliteDatabaseCtor())(path);
    holder.exec('PRAGMA journal_mode = DELETE');
    holder.exec('BEGIN EXCLUSIVE');
    holder.exec("UPDATE entities SET entityType = entityType WHERE name = 'alpha'");
    const s = new SQLiteStorage(path);
    closers.push(() => s.close());
    const started = Date.now();
    expect(() => s.getEntityByName('alpha')).toThrow(expect.objectContaining({ name: 'StorageNotLoadedError' }));
    expect(Date.now() - started).toBeLessThan(1500);
    holder.exec('COMMIT');
    holder.close();
    expect(s.getEntityByName('alpha')?.name).toBe('alpha');
  });
});
