/**
 * The governed view over `PostgreSQLStorage`, against a real database.
 *
 * The suite is skipped unless `MEMORYJS_TEST_PG_URL` holds a connection string (see
 * `tests/helpers/postgresTestDatabase.ts`). The CI job `postgres (18)` and `bun run test:postgres` run it. The unit
 * suite runs the same checks over a mocked `pg` module (`tests/unit/core/PostgreSQLStorage.test.ts`).
 */

import { afterAll, beforeAll, describe } from 'vitest';
import { PostgreSQLStorage } from '../../src/core/PostgreSQLStorage.js';
import { governedViewChecks } from '../helpers/governedPostgresChecks.js';
import { createScratchDatabase, hasDatabase, type ScratchDatabase } from '../helpers/postgresTestDatabase.js';

describe.skipIf(!hasDatabase)('governed view over PostgreSQLStorage (real database)', () => {
  let scratch: ScratchDatabase;
  const opened: PostgreSQLStorage[] = [];

  beforeAll(async () => {
    scratch = await createScratchDatabase();
  });

  afterAll(async () => {
    for (const storage of opened) await storage.close();
    await scratch?.drop();
  });

  governedViewChecks({
    open: () => {
      const storage = new PostgreSQLStorage(scratch.url);
      opened.push(storage);
      return storage;
    },
  });
});
