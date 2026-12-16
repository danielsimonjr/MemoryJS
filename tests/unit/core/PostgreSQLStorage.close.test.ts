/**
 * PostgreSQLStorage.close() with a pool that refuses a second `end()`.
 *
 * The real `pg-pool` answers a second `end()` call with a rejection ("Called end on pool more than once").
 * The mock pool here does the same and takes a turn to finish, so two close calls in one turn reach it while
 * the first end is still running. `ManagerContext.close()` followed by `closeAsync()` makes such a pair.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PostgreSQLStorage } from '../../../src/core/PostgreSQLStorage.js';
import { logger } from '../../../src/utils/logger.js';

const pools: Array<{ endCalls: number }> = [];

vi.mock('pg', () => {
  class RefusingPool {
    endCalls = 0;
    constructor(_config: { connectionString: string }) {
      pools.push(this);
    }
    on(): void { /* the storage adds an error listener */ }
    async query(): Promise<{ rows: unknown[]; rowCount: number }> {
      return { rows: [], rowCount: 0 };
    }
    async end(): Promise<void> {
      this.endCalls += 1;
      if (this.endCalls > 1) throw new Error('Called end on pool more than once');
      await new Promise((resolve) => setTimeout(resolve, 5));
    }
  }
  return { Pool: RefusingPool };
});

const URL = 'postgres://test:test@localhost:5432/test';

describe('PostgreSQLStorage.close() and a pool that refuses a second end()', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    pools.length = 0;
    warn = vi.spyOn(logger, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('two close calls in one turn end the pool once and warn about nothing', async () => {
    const storage = new PostgreSQLStorage(URL);
    await storage.appendEntity({ name: 'A', entityType: 't', observations: [] });

    await expect(Promise.all([storage.close(), storage.close()])).resolves.toEqual([undefined, undefined]);

    expect(pools).toHaveLength(1);
    expect(pools[0]?.endCalls).toBe(1);
    expect(warn).not.toHaveBeenCalled();
  });

  it('a close after a finished close does not end the pool again', async () => {
    const storage = new PostgreSQLStorage(URL);
    await storage.appendEntity({ name: 'A', entityType: 't', observations: [] });
    await storage.close();
    await storage.close();

    expect(pools[0]?.endCalls).toBe(1);
    expect(warn).not.toHaveBeenCalled();
  });

  it('a storage that is used again after a close opens a new pool and closes it once', async () => {
    const storage = new PostgreSQLStorage(URL);
    await storage.appendEntity({ name: 'A', entityType: 't', observations: [] });
    await Promise.all([storage.close(), storage.close()]);
    await storage.appendEntity({ name: 'B', entityType: 't', observations: [] });
    await Promise.all([storage.close(), storage.close()]);

    expect(pools).toHaveLength(2);
    expect(pools.map((pool) => pool.endCalls)).toEqual([1, 1]);
    expect(warn).not.toHaveBeenCalled();
  });

  it('a failed end() is logged once and the storage can be closed again', async () => {
    const storage = new PostgreSQLStorage(URL);
    await storage.appendEntity({ name: 'A', entityType: 't', observations: [] });
    const pool = pools[0] as unknown as { end: () => Promise<void> };
    pool.end = () => Promise.reject(new Error('socket closed'));

    await expect(storage.close()).resolves.toBeUndefined();

    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0]?.[0])).toContain('pool.end failed');
    await expect(storage.close()).resolves.toBeUndefined();
    expect(warn).toHaveBeenCalledTimes(1);
  });
});
