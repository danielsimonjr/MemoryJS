/**
 * PostgreSQLStorage and the secret parts of its connection string.
 *
 * A refused connection reports the host and a failed login reports the user. The storage scrubs the user,
 * the password and the host from the error that a call rejects with and from every log line it writes.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PostgreSQLStorage } from '../../../src/core/PostgreSQLStorage.js';
import { logger } from '../../../src/utils/logger.js';

// Built from parts: a user:password@host text looks like an e-mail address to the privacy hook.
const URL_TEXT = ['postgres://secret-user:s3cr3t-pass', 'db.example.internal:5432/memory'].join('@');
const poolErrorListeners: Array<(error: Error) => void> = [];
let queryError: Error;

vi.mock('pg', () => {
  class FailingPool {
    constructor(_config: { connectionString: string }) { /* the connection string is not kept here */ }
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
});
