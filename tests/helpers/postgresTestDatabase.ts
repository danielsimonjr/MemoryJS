/**
 * Helpers for the PostgreSQL integration tests (`tests/integration/postgres-*.integration.test.ts`).
 *
 * The tests run only when `MEMORYJS_TEST_PG_URL` holds a connection string. `bun run test:postgres`
 * starts a portable server and sets it. Each test file makes its own scratch database from that
 * connection and drops it at the end, so test files can run in parallel and no test touches data
 * that matters. The connection needs the CREATEDB privilege.
 *
 * `MEMORYJS_TEST_PG_CTL` (the pg_ctl program) and `MEMORYJS_TEST_PG_DATA` (the data folder) are set
 * by the script only. They let a test stop and start the server.
 */
import { spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { closeSync, openSync } from 'node:fs';
import { dirname, join } from 'node:path';

export const PG_URL = process.env.MEMORYJS_TEST_PG_URL ?? '';
const PG_CTL = process.env.MEMORYJS_TEST_PG_CTL ?? '';
const PG_DATA = process.env.MEMORYJS_TEST_PG_DATA ?? '';

/** True when a server is configured. */
export const hasDatabase = PG_URL !== '';
/** True when the test may stop and start the server. */
export const canControlServer = hasDatabase && PG_CTL !== '' && PG_DATA !== '';

interface PgClient {
  connect(): Promise<void>;
  query(text: string, params?: unknown[]): Promise<{ rows: Array<Record<string, unknown>> }>;
  end(): Promise<void>;
}

async function connect(url: string): Promise<PgClient> {
  const { Client } = (await import('pg')) as unknown as { Client: new (config: { connectionString: string }) => PgClient };
  const client = new Client({ connectionString: url });
  await client.connect();
  return client;
}

/** Run one statement on its own connection and return the rows. */
export async function query(url: string, text: string, params: unknown[] = []): Promise<Array<Record<string, unknown>>> {
  const client = await connect(url);
  try {
    return (await client.query(text, params)).rows;
  } finally {
    await client.end();
  }
}

/** The connection string with another database name. */
export function urlForDatabase(name: string): string {
  const url = new URL(PG_URL);
  url.pathname = `/${name}`;
  return url.toString();
}

export interface ScratchDatabase {
  /** Connection string of the scratch database. */
  url: string;
  name: string;
  drop(): Promise<void>;
}

/** Make an empty database. The caller drops it. */
export async function createScratchDatabase(): Promise<ScratchDatabase> {
  const name = `mjs_t_${randomBytes(5).toString('hex')}`;
  await query(PG_URL, `CREATE DATABASE "${name}"`);
  return {
    url: urlForDatabase(name),
    name,
    drop: async () => {
      await query(PG_URL, `DROP DATABASE IF EXISTS "${name}" WITH (FORCE)`);
    },
  };
}

/** Run `fn` against an empty scratch database and drop it afterwards, also when `fn` throws. */
export async function withScratchDatabase<T>(fn: (url: string) => Promise<T>): Promise<T> {
  const database = await createScratchDatabase();
  try {
    return await fn(database.url);
  } finally {
    await database.drop();
  }
}

/** Close the other connections to the database of `url`, as a network fault or an admin command would. */
export async function terminateConnections(url: string): Promise<number> {
  const rows = await query(PG_URL,
    'SELECT pg_terminate_backend(pid) AS ended FROM pg_stat_activity WHERE datname = $1 AND pid <> pg_backend_pid()',
    [new URL(url).pathname.slice(1)]);
  return rows.length;
}

function runPgCtl(args: string[]): void {
  if (!canControlServer) throw new Error('the test run does not control the server (use bun run test:postgres)');
  // Not server.log: the running server holds that file open, and Windows refuses a second open.
  const fd = openSync(join(dirname(PG_DATA), 'pg_ctl.test.log'), 'a');
  try {
    // Output goes to a file: a pipe would stay open while the server runs.
    const result = spawnSync(PG_CTL, ['-D', PG_DATA, ...args], { stdio: ['ignore', fd, fd], windowsHide: true, timeout: 90_000 });
    if (result.error || result.status !== 0) {
      throw new Error(`pg_ctl ${args.at(-1)} failed (${result.error?.message ?? `exit ${result.status}`}); see the server log`);
    }
  } finally {
    closeSync(fd);
  }
}

/** Stop the server, closing every connection. `immediate` skips the shutdown checkpoint. */
export function stopServer(mode: 'fast' | 'immediate' = 'fast'): void {
  runPgCtl(['-m', mode, '-w', '-t', '60', 'stop']);
}

/** Start the stopped server on the same port and wait until it accepts connections. */
export function startServer(): void {
  runPgCtl(['-l', join(dirname(PG_DATA), 'server.log'), '-w', '-t', '60', 'start']);
}
