/**
 * Cold sync reads at the edges: mmap-sized files, closed SQLite storages, missing files, unreadable
 * paths and records that the index build refuses.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'fs';
import { join } from 'path';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { SQLiteStorage } from '../../../src/core/SQLiteStorage.js';
import { EntityManager } from '../../../src/core/EntityManager.js';
import { cleanupTempDirs, makeTempDir, makeTempJsonlPath, makeTempSqlitePath } from '../../helpers/tempStorage.js';

const ENV_KEYS = ['MEMORY_USE_MMAP', 'MEMORY_MMAP_THRESHOLD_BYTES'] as const;
const savedEnv = ENV_KEYS.map((k) => [k, process.env[k]] as const);

afterEach(() => {
  for (const [k, v] of savedEnv) {
    if (v === undefined) delete process.env[k];
    else process.env[k] = v;
  }
  cleanupTempDirs();
});

const notLoaded = expect.objectContaining({ name: 'StorageNotLoadedError' });

describe('GraphStorage cold sync reads', () => {
  it('throw StorageNotLoadedError and read nothing for a file that the async load reads by mmap', async () => {
    const path = makeTempJsonlPath();
    await new EntityManager(new GraphStorage(path)).createEntities([{ name: 'alpha', entityType: 't', observations: [] }]);
    process.env.MEMORY_USE_MMAP = 'true';
    process.env.MEMORY_MMAP_THRESHOLD_BYTES = '1';
    const fresh = new GraphStorage(path);
    expect(() => fresh.getEntityByName('alpha')).toThrow(notLoaded);
    await fresh.ensureLoaded();
    expect(fresh.getEntityByName('alpha')?.name).toBe('alpha');
  });

  it('throw StorageNotLoadedError with the cause for a path that cannot be read', () => {
    const dir = makeTempDir('memoryjs-eisdir-');
    const asDir = join(dir, 'memory.jsonl');
    mkdirSync(asDir);
    const storage = new GraphStorage(asDir);
    let caught: unknown;
    try { storage.getEntityByName('alpha'); } catch (error) { caught = error; }
    expect(caught).toEqual(notLoaded);
    expect((caught as { cause?: { code?: string } }).cause?.code).toMatch(/EISDIR|EPERM|EACCES/);
  });

  it('commit nothing when the index build throws, on the sync and the async path', async () => {
    const path = makeTempJsonlPath();
    writeFileSync(path, [
      JSON.stringify({ type: 'entity', name: 'a', entityType: 't' }),
      JSON.stringify({ type: 'entity', name: 'b', entityType: 't', observations: [] }),
      JSON.stringify({ type: 'relation', from: 'a', to: 'b', relationType: 'r' }),
    ].join('\n') + '\n');
    const sync = new GraphStorage(path);
    expect(() => sync.getRelationsFrom('a')).toThrow();
    expect(() => sync.getRelationsFrom('a')).toThrow();
    expect(sync.cachedGraph).toBeNull();
    const asyncStorage = new GraphStorage(path);
    await expect(asyncStorage.ensureLoaded()).rejects.toThrow();
    expect(asyncStorage.cachedGraph).toBeNull();
  });
});

describe('SQLiteStorage cold sync reads', () => {
  it('serve the retained cache after close and open nothing, so the directory can be removed', async () => {
    const path = makeTempSqlitePath();
    const storage = new SQLiteStorage(path);
    await new EntityManager(storage).createEntities([{ name: 'alpha', entityType: 't', observations: [] }]);
    storage.close();
    expect(storage.getEntityByName('alpha')?.name).toBe('alpha');
    storage.removeEmbedding('alpha');
    storage.clearAllEmbeddings();
    const dir = join(path, '..');
    rmSync(dir, { recursive: true, force: true });
    expect(existsSync(dir)).toBe(false);
  });

  it('return not-found and create no file for a path with no database', () => {
    const path = makeTempSqlitePath();
    const storage = new SQLiteStorage(path);
    expect(storage.getEntityByName('alpha')).toBeUndefined();
    expect(storage.hasRelations('alpha')).toBe(false);
    expect(readdirSync(join(path, '..'))).toEqual([]);
    storage.close();
  });
});
