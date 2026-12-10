/**
 * The open that a cold sync read starts waits a short time for a lock that another connection holds.
 *
 * A row without an id makes the open write a backfill (`migrateEntitiesTable`), and that write needs the
 * write lock. A second connection that holds `BEGIN EXCLUSIVE` on the WAL database blocks the write, so the
 * open waits for its busy timeout. With the normal 5 s timeout the read stalls for about 5.6 s. With the
 * short default it throws `StorageNotLoadedError` after about 250 ms.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { SQLiteStorage } from '../../../src/core/SQLiteStorage.js';
import { createNodeSqliteDatabaseCtor } from '../../../src/core/nodeSqliteAdapter.js';
import { cleanupTempDirs, makeTempSqlitePath } from '../../helpers/tempStorage.js';

const ENV_KEY = 'MEMORY_SQLITE_SYNC_OPEN_BUSY_TIMEOUT_MS';
const saved = process.env[ENV_KEY];
const closers: Array<() => unknown> = [];

afterEach(async () => {
  for (const close of closers.splice(0).reverse()) await close();
  if (saved === undefined) delete process.env[ENV_KEY];
  else process.env[ENV_KEY] = saved;
  cleanupTempDirs();
});

/** A database whose one row has no id, held under `BEGIN EXCLUSIVE` by a second connection. */
async function lockedDatabase(): Promise<{ path: string; release: () => void }> {
  const path = makeTempSqlitePath();
  const seed = new SQLiteStorage(path);
  await seed.ensureLoaded();
  // `appendEntity` writes no id, so the next open backfills one.
  await seed.appendEntity({ name: 'alpha', entityType: 'note', observations: ['x'] });
  await seed.close();
  const holder = new (createNodeSqliteDatabaseCtor())(path);
  holder.exec('BEGIN EXCLUSIVE');
  let released = false;
  const release = (): void => {
    if (released) return;
    released = true;
    holder.exec('ROLLBACK');
    holder.close();
  };
  closers.push(release);
  return { path, release };
}

function coldSyncRead(storage: SQLiteStorage): { ms: number; error: unknown } {
  const started = Date.now();
  try {
    storage.getEntityByName('alpha');
    return { ms: Date.now() - started, error: undefined };
  } catch (error) {
    return { ms: Date.now() - started, error };
  }
}

describe('sync open busy timeout', () => {
  it('a cold sync read gives up after the short default, and succeeds once the lock is gone', async () => {
    delete process.env[ENV_KEY];
    const { path, release } = await lockedDatabase();
    const storage = new SQLiteStorage(path);
    closers.push(() => storage.close());

    const { ms, error } = coldSyncRead(storage);
    expect(error).toMatchObject({ name: 'StorageNotLoadedError' });
    expect(ms).toBeLessThan(1500);

    release();
    expect(storage.getEntityByName('alpha')?.name).toBe('alpha');
  });

  it('the env override sets the wait: 5000 ms takes about 5 s', async () => {
    process.env[ENV_KEY] = '5000';
    const { path, release } = await lockedDatabase();
    const storage = new SQLiteStorage(path);
    closers.push(() => storage.close());

    const { ms, error } = coldSyncRead(storage);
    expect(error).toMatchObject({ name: 'StorageNotLoadedError' });
    expect(ms).toBeGreaterThanOrEqual(4500);

    release();
    expect(storage.getEntityByName('alpha')?.name).toBe('alpha');
  });
});
