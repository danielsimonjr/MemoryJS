/**
 * ManagerContext on a real PostgreSQL connection string.
 *
 * `new ManagerContext(url)` must hand the string to the storage unchanged, name the sidecar files from their
 * own base path, and keep the user, the password and the host out of every error text and log line.
 * Run with `bun run test:postgres` (see postgres-storage.integration.test.ts).
 */
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { inspect } from 'node:util';
import { ManagerContext } from '../../src/core/ManagerContext.js';
import { TransactionManager } from '../../src/core/TransactionManager.js';
import { logger } from '../../src/utils/logger.js';
import { cleanupTempDirs, makeTempDir } from '../helpers/tempStorage.js';
import { createScratchDatabase, hasDatabase, type ScratchDatabase } from '../helpers/postgresTestDatabase.js';

describe.skipIf(!hasDatabase)('ManagerContext on a PostgreSQL connection string', () => {
  let database: ScratchDatabase;
  let workDir: string;
  let sideBase: string;

  beforeAll(async () => {
    database = await createScratchDatabase();
  });

  afterAll(async () => {
    await database?.drop();
  });

  beforeEach(() => {
    workDir = makeTempDir('memoryjs-pgurl-it-');
    mkdirSync(join(workDir, 'side'));
    sideBase = join(workDir, 'side', 'memory.jsonl');
    vi.stubEnv('MEMORY_STORAGE_TYPE', 'postgres');
    vi.stubEnv('MEMORY_SIDECAR_BASE_PATH', '');
    // A path that is resolved against the current folder lands in the work folder, where the test can see it.
    vi.spyOn(process, 'cwd').mockReturnValue(workDir);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    cleanupTempDirs();
  });

  it('writes an entity through ctx.storage, closes with closeAsync, opens again and reads it', async () => {
    const first = new ManagerContext({ storagePath: database.url, sidecarBasePath: sideBase });
    // The storage call is used: PostgreSQLStorage has no `graphMutex` yet, which `EntityManager.createEntities` needs.
    await first.storage.appendEntity({ name: 'Alice', entityType: 'person', observations: ['likes tea'] });
    await first.closeAsync();

    const second = new ManagerContext({ storagePath: database.url, sidecarBasePath: sideBase });
    const alice = (await second.storage.loadGraph()).entities.find((entity) => entity.name === 'Alice');
    await second.closeAsync();

    expect(alice?.observations).toEqual(['likes tea']);
    // No file or folder is made from the connection string.
    expect(readdirSync(workDir)).toEqual(['side']);
  });

  it('a failed login and a refused connection leave no user, password or host in the error or the log', async () => {
    const warn = vi.spyOn(logger, 'warn').mockImplementation(() => undefined);
    const wrongPassword = new URL(database.url);
    wrongPassword.password = 'wrong-password-xyz';
    const refused = new URL(database.url);
    refused.port = '1';

    for (const url of [wrongPassword, refused]) {
      const ctx = new ManagerContext({ storagePath: url.toString(), sidecarBasePath: sideBase });
      const error = await ctx.entityManager.getEntity('Alice').then(() => undefined, (e: unknown) => e);
      await ctx.closeAsync();

      expect(error).toBeInstanceOf(Error);
      const shown = JSON.stringify(error, Object.getOwnPropertyNames(error as object)) + JSON.stringify(warn.mock.calls);
      for (const secret of [url.username, url.password, url.hostname, url.toString()]) {
        if (secret) expect(shown).not.toContain(secret);
      }
    }
  });

  it('a failed login and a refused connection with user, password and host in the query string leave no secret in the error or the log', async () => {
    const warn = vi.spyOn(logger, 'warn').mockImplementation(() => undefined);
    const real = new URL(database.url);
    const inQuery = (port: string): string =>
      `postgres://${encodeURIComponent(real.username)}:wrong-password-xyz@/${real.pathname.slice(1)}?host=${real.hostname}&port=${port}`;
    const passwordInQuery = `postgres://${real.hostname}:${real.port}/${real.pathname.slice(1)}?user=${encodeURIComponent(real.username)}&password=wrong-password-xyz`;

    for (const url of [inQuery(real.port), inQuery('1'), passwordInQuery]) {
      const ctx = new ManagerContext({ storagePath: url, sidecarBasePath: sideBase });
      const error = await ctx.entityManager.getEntity('Alice').then(() => undefined, (e: unknown) => e);
      await ctx.closeAsync();

      expect(error).toBeInstanceOf(Error);
      const shown = JSON.stringify(error, Object.getOwnPropertyNames(error as object)) + JSON.stringify(warn.mock.calls);
      for (const secret of [real.username, 'wrong-password-xyz', real.hostname, url]) {
        if (secret) expect(shown).not.toContain(secret);
      }
    }
  });

  it('shows no user, password or host of the context, the storage and the pool, with a pool that holds a live connection', async () => {
    const real = new URL(database.url);
    const ctx = new ManagerContext({ storagePath: database.url, sidecarBasePath: sideBase });
    await ctx.storage.appendEntity({ name: 'Printed', entityType: 'person', observations: [] });
    const seen = new WeakSet<object>();
    const json = (value: unknown): string => JSON.stringify(value, (_key, item: unknown) => {
      if (typeof item === 'object' && item !== null) {
        if (seen.has(item)) return '[cycle]';
        seen.add(item);
      }
      return item;
    });
    const pool = (ctx.storage as unknown as { pool: unknown }).pool;
    expect(pool).not.toBeNull();

    for (const value of [ctx, ctx.storage, pool]) {
      const shown = [json(value), inspect(value, { depth: Infinity, showHidden: true, maxArrayLength: null, maxStringLength: null })];
      for (const text of shown) {
        for (const secret of [real.username, real.password, real.hostname]) expect(text).not.toContain(secret);
      }
    }
    await ctx.closeAsync();
  });

  it('builds a TransactionManager with the sidecar base path, commits through it and reads the entity back', async () => {
    const ctx = new ManagerContext({ storagePath: database.url, sidecarBasePath: sideBase });
    const transaction = new TransactionManager(ctx.storage, { sidecarBasePath: sideBase });

    transaction.begin();
    transaction.createEntity({ name: 'Staged', entityType: 'person', observations: ['committed by a manager'] });
    await transaction.commit();

    const staged = (await ctx.storage.loadGraph()).entities.find((entity) => entity.name === 'Staged');
    await ctx.closeAsync();
    expect(staged?.observations).toEqual(['committed by a manager']);
  });
});
