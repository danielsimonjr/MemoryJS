/**
 * PostgreSQLStorage cold-load tests against a real database.
 *
 * The suite is skipped unless `MEMORYJS_TEST_PG_URL` holds a connection string. The one command
 * that runs it is `bun run test:postgres`: it starts a portable PostgreSQL server, sets the
 * variable for the test process only, and stops the server afterwards. To use your own server,
 * set the variable (for example `postgres://user:password@localhost:5432/postgres`) and run vitest
 * on the file. The server needs the `pg` package and a user with the CREATEDB privilege: the suite
 * makes its own scratch database and drops it, and never touches the database in the string.
 *
 * The unit suite (`tests/unit/core/PostgreSQLStorage.test.ts`) pins the same two behaviours
 * over a mocked `pg` module. These tests pin them over the real driver.
 */

import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { PostgreSQLStorage } from '../../src/core/PostgreSQLStorage.js';
import { createScratchDatabase, hasDatabase, type ScratchDatabase } from '../helpers/postgresTestDatabase.js';

describe.skipIf(!hasDatabase)('PostgreSQLStorage cold load (real database)', () => {
  let scratch: ScratchDatabase;
  const opened: PostgreSQLStorage[] = [];
  const open = (): PostgreSQLStorage => {
    const storage = new PostgreSQLStorage(scratch.url);
    opened.push(storage);
    return storage;
  };

  beforeAll(async () => {
    scratch = await createScratchDatabase();
  });

  beforeEach(async () => {
    await open().saveGraph({ entities: [], relations: [] });
    await open().appendEntity({ name: 'Alpha', entityType: 'note', observations: ['x'] });
  });

  afterAll(async () => {
    for (const storage of opened) await storage.close();
    await scratch?.drop();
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
