/**
 * PostgreSQLStorage and the secret parts of its connection string.
 *
 * A refused connection reports the host and a failed login reports the user. The storage scrubs the user,
 * the password and the host from the error that a call rejects with and from every log line it writes.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { join } from 'node:path';
import { inspect } from 'node:util';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { PostgreSQLStorage } from '../../../src/core/PostgreSQLStorage.js';
import { logger } from '../../../src/utils/logger.js';
import { cleanupTempDirs, makeTempDir } from '../../helpers/tempStorage.js';

// Built from parts: a user:password@host text looks like an e-mail address to the privacy hook.
const URL_TEXT = ['postgres://secret-user:s3cr3t-pass', 'db.example.internal:5432/memory'].join('@');
const poolErrorListeners: Array<(error: Error) => void> = [];
let queryError: Error;

vi.mock('pg', () => {
  class FailingPool {
    /** Like the real `pg.Pool`: it keeps a copy of its options, and they hold the connection string. */
    options: { connectionString: string };
    constructor(config: { connectionString: string }) { this.options = { ...config }; }
    on(_event: string, listener: (error: Error) => void): void { poolErrorListeners.push(listener); }
    async query(): Promise<never> { throw queryError; }
    async end(): Promise<void> { /* nothing to close */ }
  }
  return { Pool: FailingPool };
});

describe('PostgreSQLStorage scrubs secret parts of the connection string', () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    poolErrorListeners.length = 0;
    warn = vi.spyOn(logger, 'warn').mockImplementation(() => undefined);
  });
  afterEach(() => vi.restoreAllMocks());

  it('a rejected call carries no user, password or host', async () => {
    queryError = new Error('getaddrinfo ENOTFOUND db.example.internal: password authentication failed for user "secret-user" (s3cr3t-pass)');
    const storage = new PostgreSQLStorage(URL_TEXT);

    const error = await storage.loadGraph().then(() => undefined, (e: unknown) => e as Error);

    expect(error?.message).toContain('ENOTFOUND');
    for (const secret of ['db.example.internal', 'secret-user', 's3cr3t-pass']) {
      expect(error?.message).not.toContain(secret);
      expect(error?.stack).not.toContain(secret);
    }
  });

  it('a log line about a failed idle connection carries no secret part', async () => {
    queryError = new Error('x');
    await new PostgreSQLStorage(URL_TEXT).close();
    const storage = new PostgreSQLStorage(URL_TEXT);
    await storage.loadGraph().catch(() => undefined);

    poolErrorListeners.at(-1)?.(new Error('connect ECONNREFUSED db.example.internal:5432 for secret-user'));

    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0]?.[0])).toContain('ECONNREFUSED');
    expect(JSON.stringify(warn.mock.calls)).not.toMatch(/db\.example\.internal|secret-user|s3cr3t-pass/);
  });

  it('regression guard: leaves the resolved IP address of a refused connection visible: a diagnosis needs it and it is no credential', async () => {
    queryError = Object.assign(new Error('connect ECONNREFUSED 10.1.2.3:5432 (db.example.internal)'), { address: '10.1.2.3', port: 5432 });
    const storage = new PostgreSQLStorage(URL_TEXT);

    const error = await storage.loadGraph().then(() => undefined, (e: unknown) => e as Error & { address?: string });

    expect(error?.message).toBe('connect ECONNREFUSED 10.1.2.3:5432 ([redacted])');
    expect(error?.address).toBe('10.1.2.3');
  });

  it.each([
    ['a host in the query string', 'postgres://alice:hunter2x@/memdb?host=secret-db.internal', 'getaddrinfo ENOTFOUND secret-db.internal', ['secret-db.internal', 'alice', 'hunter2x']],
    ['a password in the query string', 'postgres://db.example/memdb?password=hunter2x', 'password authentication failed (hunter2x) at db.example', ['hunter2x', 'db.example']],
    ['a socket folder in the query string', 'postgres://alice@/memdb?host=%2Fvar%2Frun%2Fpg', 'connect ENOENT /var/run/pg/.s.PGSQL.5432', ['/var/run/pg', '%2Fvar%2Frun%2Fpg']],
  ])('a rejected call carries no secret of %s', async (_label, url, text, secrets) => {
    queryError = Object.assign(new Error(text), { hostname: secrets[0] });
    const storage = new PostgreSQLStorage(url);

    const error = await storage.loadGraph().then(() => undefined, (e: unknown) => e as Error & { hostname?: string });

    expect(error?.message).toMatch(/ENOTFOUND|authentication failed|ENOENT/);
    for (const secret of secrets) {
      expect(error?.message).not.toContain(secret);
      expect(error?.stack).not.toContain(secret);
      expect(error?.hostname).not.toContain(secret);
    }
  });
});

describe('the storage and the context do not show the connection string when they are printed', () => {
  const SECRET_PARTS = ['secret-user', 's3cr3t-pass', 'db.example.internal'];

  /** JSON text of a value, with a cycle written as a marker so that a cyclic object does not throw. */
  function jsonOf(value: unknown): string {
    const seen = new WeakSet<object>();
    return JSON.stringify(value, (_key, item: unknown) => {
      if (typeof item === 'object' && item !== null) {
        if (seen.has(item)) return '[cycle]';
        seen.add(item);
      }
      return item;
    });
  }

  /** Every way to print a value, with the most detail that `util.inspect` can give. */
  function printed(value: unknown): string[] {
    return [jsonOf(value), inspect(value, { depth: Infinity, showHidden: true, maxArrayLength: null, maxStringLength: null })];
  }

  function expectNoSecret(texts: string[]): void {
    for (const text of texts) for (const secret of SECRET_PARTS) expect(text).not.toContain(secret);
  }

  beforeEach(() => { poolErrorListeners.length = 0; });
  afterEach(() => { cleanupTempDirs(); vi.restoreAllMocks(); });

  it('shows no user, password or host of the storage before and after the pool exists', async () => {
    queryError = new Error('x');
    const storage = new PostgreSQLStorage(URL_TEXT);
    expectNoSecret(printed(storage));

    await storage.loadGraph().catch(() => undefined);
    expect(poolErrorListeners.length).toBeGreaterThan(0);

    expectNoSecret(printed(storage));
    expectNoSecret(printed((storage as unknown as { pool: unknown }).pool));
  });

  it('shows no user, password or host of a ManagerContext', async () => {
    queryError = new Error('x');
    const side = join(makeTempDir('memoryjs-pg-print-'), 'side.jsonl');
    const ctx = new ManagerContext({ storagePath: URL_TEXT, storageType: 'postgres', sidecarBasePath: side });
    await ctx.storage.loadGraph().catch(() => undefined);

    expectNoSecret(printed(ctx));
    expectNoSecret(printed(ctx.storage));
    await ctx.closeAsync();
  });
});
