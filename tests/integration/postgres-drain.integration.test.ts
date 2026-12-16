/**
 * PostgreSQLStorage: the drain of pending writes and the close of the pool, against a real database.
 *
 * `ManagerContext.closeAsync()` waits for `storage.whenWritesSettled()` and then calls `storage.close()`. These
 * tests run that order on the storage itself. A mock cannot show that a write which is still in the pool queue
 * ends up in the table, that the server closes the connections after `close()`, or that a second `pool.end()`
 * is refused. The CI job `postgres (18)` and `bun run test:postgres` run them; they skip when no server is
 * configured (see tests/helpers/postgresTestDatabase.ts).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PostgreSQLStorage } from '../../src/core/PostgreSQLStorage.js';
import { logger } from '../../src/utils/logger.js';
import type { Entity } from '../../src/types/index.js';
import { PG_URL, createScratchDatabase, hasDatabase, query, type ScratchDatabase } from '../helpers/postgresTestDatabase.js';

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));
const entity = (name: string): Entity => ({ name, entityType: 'thing', observations: [`fact of ${name}`] });

describe.skipIf(!hasDatabase)('PostgreSQLStorage drain and close (real database)', () => {
  let scratch: ScratchDatabase;
  const opened: PostgreSQLStorage[] = [];
  const open = (): PostgreSQLStorage => {
    const storage = new PostgreSQLStorage(scratch.url);
    opened.push(storage);
    return storage;
  };

  /**
   * The number of client connections to the scratch database. The admin query uses another database, and the
   * filter leaves out a server worker (autovacuum) that visits the database.
   */
  const connections = async (): Promise<number> => {
    const [row] = await query(PG_URL,
      "SELECT count(*)::int AS n FROM pg_stat_activity WHERE datname = $1 AND backend_type = 'client backend'", [scratch.name]);
    return Number(row?.n);
  };

  /** Names that a new storage reads from the table, so the answer does not come from the cache of the writer. */
  const storedNames = async (): Promise<string[]> => {
    const reader = new PostgreSQLStorage(scratch.url);
    try {
      return (await reader.getGraphForMutation()).entities.map((item) => item.name).sort();
    } finally {
      await reader.close();
    }
  };

  /** Poll until the server has closed every connection: a backend leaves a short time after the client closes. */
  const untilNoConnections = async (): Promise<number> => {
    let count = await connections();
    for (let attempt = 0; count > 0 && attempt < 100; attempt++) {
      await sleep(100);
      count = await connections();
    }
    return count;
  };

  beforeEach(async () => {
    scratch = await createScratchDatabase();
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    for (const storage of opened.splice(0)) await storage.close();
    await scratch?.drop();
  });

  it('whenWritesSettled opens nothing: a storage that was never used makes no connection', async () => {
    const storage = open();
    await expect(storage.whenWritesSettled()).resolves.toBeUndefined();
    expect(await connections()).toBe(0);
  });

  it('whenWritesSettled resolves after every pending write is in the table', async () => {
    const writer = open();
    await writer.ensureLoaded();
    let settledEarly = 0;
    const writes = Array.from({ length: 100 }, (_, index) =>
      writer.appendEntity(entity(`w${String(index).padStart(3, '0')}`)).then(
        () => { settledEarly += 1; return 'ok'; },
        (error: Error) => error.message,
      ),
    );
    // A write needs a round trip to the server, so none can have settled in this turn: the drain has work to do.
    await Promise.resolve();
    expect(settledEarly).toBe(0);

    await writer.whenWritesSettled();

    expect(await storedNames()).toHaveLength(100);
    expect((await Promise.all(writes)).filter((outcome) => outcome === 'ok')).toHaveLength(100);
  });

  it('close after whenWritesSettled keeps every write and ends every server connection', async () => {
    const writer = open();
    await writer.ensureLoaded();
    const writes = Array.from({ length: 100 }, (_, index) =>
      writer.appendEntity(entity(`c${String(index).padStart(3, '0')}`)).then(() => 'ok', (error: Error) => error.message),
    );
    await Promise.resolve();
    // The pool holds connections now, so a count of 0 after the close means something.
    expect(await connections()).toBeGreaterThan(0);

    await writer.whenWritesSettled();
    await writer.close();

    expect((await Promise.all(writes)).filter((outcome) => outcome === 'ok')).toHaveLength(100);
    expect(await untilNoConnections()).toBe(0);
    expect(await storedNames()).toHaveLength(100);
  });

  it('a write that fails during the drain rejects its own caller, does not stop the drain, and leaves no trace', async () => {
    const writer = open();
    await writer.ensureLoaded();
    const outcome = (write: Promise<void>): Promise<string> => write.then(() => 'ok', (error: Error) => error.message);
    const before = Array.from({ length: 20 }, (_, index) => outcome(writer.appendEntity(entity(`a${String(index).padStart(2, '0')}`))));
    // PostgreSQL refuses this timestamp, so this one insert fails while the others around it run.
    const bad = outcome(writer.appendEntity({ ...entity('bad'), createdAt: 'not a date' }));
    const after = Array.from({ length: 20 }, (_, index) => outcome(writer.appendEntity(entity(`b${String(index).padStart(2, '0')}`))));
    await Promise.resolve();

    await expect(writer.whenWritesSettled()).resolves.toBeUndefined();

    expect(await bad).toMatch(/timestamp/);
    expect([...(await Promise.all(before)), ...(await Promise.all(after))].filter((result) => result !== 'ok')).toEqual([]);
    const names = await storedNames();
    expect(names).toHaveLength(40);
    expect(names).not.toContain('bad');
    // The cache of the writer holds what the table holds.
    expect(writer.getEntityByName('bad')).toBeUndefined();
    expect(writer.cachedGraph?.entities).toHaveLength(40);
    await writer.close();
    expect(await untilNoConnections()).toBe(0);
  });

  it('a second close is safe: after the first, and in the same turn', async () => {
    const warn = vi.spyOn(logger, 'warn').mockImplementation(() => undefined);
    const sequential = open();
    await sequential.appendEntity(entity('one'));
    await sequential.close();
    await expect(sequential.close()).resolves.toBeUndefined();

    const together = open();
    await together.appendEntity(entity('two'));
    await expect(Promise.all([together.close(), together.close()])).resolves.toEqual([undefined, undefined]);

    // pg refuses a second `end()` on one pool. The storage must not call it, so there is nothing to warn about.
    expect(warn.mock.calls.filter(([message]) => String(message).includes('pool.end failed'))).toEqual([]);
    expect(await untilNoConnections()).toBe(0);
    expect(await storedNames()).toEqual(['one', 'two']);
  });
});
