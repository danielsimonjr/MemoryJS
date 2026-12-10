/**
 * PostgreSQLStorage cold-load tests against a real database.
 *
 * The suite is skipped unless `MEMORYJS_TEST_PG_URL` holds a connection string, for example
 * `MEMORYJS_TEST_PG_URL=postgres://user:password@localhost:5432/scratch npx vitest run tests/integration/postgres-storage.integration.test.ts`.
 * It needs the `pg` package. Each test replaces the contents of the `entities` and `relations`
 * tables, so point it at an empty scratch database, never at data worth keeping.
 *
 * The unit suite (`tests/unit/core/PostgreSQLStorage.test.ts`) pins the same two behaviours
 * over a mocked `pg` module. These tests pin them over the real driver.
 */

import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { PostgreSQLStorage } from '../../src/core/PostgreSQLStorage.js';

const URL = process.env.MEMORYJS_TEST_PG_URL ?? '';

describe.skipIf(URL === '')('PostgreSQLStorage cold load (real database)', () => {
  const opened: PostgreSQLStorage[] = [];
  const open = (): PostgreSQLStorage => {
    const storage = new PostgreSQLStorage(URL);
    opened.push(storage);
    return storage;
  };

  beforeEach(async () => {
    await open().saveGraph({ entities: [], relations: [] });
    await open().appendEntity({ name: 'Alpha', entityType: 'note', observations: ['x'] });
  });

  afterAll(async () => {
    for (const storage of opened) await storage.close();
  });

  it('an index build that throws leaves the storage not loaded, and the next ensureLoaded retries', async () => {
    const fresh = open();
    const internals = fresh as unknown as { rebuildIndexes: (graph: unknown) => void };
    const real = internals.rebuildIndexes.bind(fresh);
    let calls = 0;
    internals.rebuildIndexes = (graph: unknown) => {
      calls++;
      if (calls === 1) throw new Error('index build failed');
      real(graph);
    };

    await expect(fresh.ensureLoaded()).rejects.toThrow('index build failed');
    expect(fresh.isLoaded()).toBe(false);

    await fresh.ensureLoaded();
    expect(fresh.isLoaded()).toBe(true);
    expect(fresh.getEntityByName('Alpha')?.entityType).toBe('note');
  });

  it('two concurrent cold loads issue one read of each table', async () => {
    const fresh = open();
    const pool = await (fresh as unknown as { getPool: () => Promise<{ query: (sql: string) => Promise<unknown> }> }).getPool();
    const query = vi.spyOn(pool, 'query');

    await Promise.all([fresh.ensureLoaded(), fresh.ensureLoaded()]);

    const reads = (table: string): number =>
      query.mock.calls.filter(([sql]) => typeof sql === 'string' && sql.trim().toUpperCase().startsWith(`SELECT * FROM ${table}`)).length;
    expect(reads('ENTITIES')).toBe(1);
    expect(reads('RELATIONS')).toBe(1);
    expect(fresh.getEntityByName('Alpha')?.entityType).toBe('note');
  });
});
