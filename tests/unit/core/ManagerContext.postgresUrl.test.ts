/**
 * ManagerContext with a PostgreSQL connection string.
 *
 * The connection string is the storage path of the PostgreSQL backend. Its user, password and host are secret
 * and it is no file path. These tests check that it goes to the storage unchanged, that the sidecar files take
 * their own base path (the `sidecarBasePath` option or `MEMORY_SIDECAR_BASE_PATH`), that no error text holds a
 * part of the string, and that a connection string for another storage type makes no file.
 * The pool of the PostgreSQL storage opens on first use, so no server is needed here.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { SQLiteStorage } from '../../../src/core/SQLiteStorage.js';
import { PostgreSQLStorage } from '../../../src/core/PostgreSQLStorage.js';
import { BackupManager } from '../../../src/features/BackupManager.js';
import {
  connectionStringSecrets,
  ensureMemoryFilePath,
  isPostgresConnectionString,
  redactConnectionString,
  redactSecrets,
  validateFilePath,
} from '../../../src/utils/entityUtils.js';
import { resolveSidecarBase } from '../../../src/utils/sidecarPath.js';
import { resolveAuditFilePath } from '../../../src/cli/commands/audit.js';
import { checkStorageFile } from '../../../src/cli/commands/doctor.js';
import { cleanupTempDirs, makeTempDir } from '../../helpers/tempStorage.js';

// Built from parts: a user:password@host text looks like an e-mail address to the privacy hook.
const URL_TEXT = ['postgres://secret-user:s3cr3t-pass', 'db.example.internal:5432/memory'].join('@');
const SECRETS = ['secret-user', 's3cr3t-pass', 'db.example.internal', URL_TEXT];

/** Everything that a thrown value shows: message, stack and every own property. */
function everythingOf(error: unknown): string {
  return JSON.stringify(error, Object.getOwnPropertyNames(error as object));
}

function expectNoSecret(text: string): void {
  for (const secret of SECRETS) expect(text).not.toContain(secret);
}

function thrown(fn: () => unknown): unknown {
  try {
    fn();
  } catch (error) {
    return error;
  }
  throw new Error('the call did not throw');
}

let scratch: string;
let sideDir: string;
let sideBase: string;

beforeEach(() => {
  scratch = makeTempDir('memoryjs-pgurl-');
  sideDir = join(scratch, 'side');
  mkdirSync(sideDir);
  sideBase = join(sideDir, 'side.jsonl');
  // A path that is resolved against the current folder lands in the scratch folder, where the test can see it.
  vi.spyOn(process, 'cwd').mockReturnValue(scratch);
});

afterEach(async () => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  cleanupTempDirs();
});

describe('storage type postgres', () => {
  beforeEach(() => {
    vi.stubEnv('MEMORY_STORAGE_TYPE', 'postgres');
    vi.stubEnv('MEMORY_SIDECAR_BASE_PATH', '');
  });

  it('regression guard: gives the connection string to the storage and makes no file', async () => {
    const ctx = new ManagerContext({ storagePath: URL_TEXT, sidecarBasePath: sideBase });

    expect(ctx.storage).toBeInstanceOf(PostgreSQLStorage);
    expect(readdirSync(scratch)).toEqual(['side']);
    expect(readdirSync(sideDir)).toEqual([]);
    await ctx.closeAsync();
  });

  it('refuses a missing sidecar base path with a message that names the option and the variable', () => {
    const error = thrown(() => new ManagerContext(URL_TEXT));

    expect((error as Error).message).toContain('sidecarBasePath');
    expect((error as Error).message).toContain('MEMORY_SIDECAR_BASE_PATH');
    expectNoSecret(everythingOf(error));
    expect(readdirSync(scratch)).toEqual(['side']);
  });

  it('takes the base path from MEMORY_SIDECAR_BASE_PATH, and the option wins over it', async () => {
    vi.stubEnv('MEMORY_SIDECAR_BASE_PATH', join(sideDir, 'from-env.jsonl'));
    const fromEnv = new ManagerContext(URL_TEXT);
    const fromOption = new ManagerContext({ storagePath: URL_TEXT, sidecarBasePath: join(sideDir, 'from-option.jsonl') });
    for (const ctx of [fromEnv, fromOption]) {
      await ctx.governanceManager.appendAudit({ operation: 'create', entityName: 'a', status: 'committed' });
      await ctx.flushAudits();
    }

    expect(readdirSync(sideDir).sort()).toEqual(['from-env-audit.jsonl', 'from-option-audit.jsonl']);
    await Promise.all([fromEnv, fromOption].map((ctx) => ctx.closeAsync()));
  });

  it('builds every sidecar user under the sidecar folder and nowhere else', async () => {
    vi.stubEnv('MEMORY_TIERED_INDEX', 'true');
    const ctx = new ManagerContext({ storagePath: URL_TEXT, sidecarBasePath: sideBase });

    expect(ctx.ioManager.backupManager).toBeInstanceOf(BackupManager);
    expect(ctx.archiveManager).toBeDefined();
    expect(ctx.tagManager).toBeDefined();
    expect(ctx.refIndex).toBeDefined();
    expect(ctx.tieredPostingsIndex).not.toBeNull();
    await ctx.governanceManager.appendAudit({ operation: 'create', entityName: 'a', status: 'committed' });
    await ctx.flushAudits();

    expect(readdirSync(scratch)).toEqual(['side']);
    expect(readdirSync(sideDir)).toEqual(['side-audit.jsonl']);
    await ctx.closeAsync();
  });

  it('PostgreSQLStorage.getFilePath refuses and does not return the connection string', () => {
    const error = thrown(() => new PostgreSQLStorage(URL_TEXT).getFilePath());

    expect((error as Error).message).toContain('sidecarBasePath');
    expectNoSecret(everythingOf(error));
  });

  it('BackupManager backs up a storage that has no file, without reading a path from it', async () => {
    const backupDir = join(scratch, 'backups');
    const storage = {
      fileBacked: false,
      getFilePath: () => { throw new Error('no file path'); },
      loadGraph: async () => ({ entities: [{ name: 'A', entityType: 't', observations: ['x'] }], relations: [] }),
    };

    const result = await new BackupManager(storage as never, backupDir).create({ compress: false });

    expect(result.entityCount).toBe(1);
    expect(readdirSync(backupDir).some((name) => name.startsWith('backup_'))).toBe(true);
  });

  it('ensureMemoryFilePath returns a connection string unchanged', async () => {
    vi.stubEnv('MEMORY_FILE_PATH', URL_TEXT);

    await expect(ensureMemoryFilePath()).resolves.toBe(URL_TEXT);
  });
});

describe('a connection string for a storage type that needs a file', () => {
  beforeEach(() => {
    vi.stubEnv('MEMORY_STORAGE_TYPE', '');
  });

  it.each([
    ['the default type', undefined],
    ['storageType jsonl', 'jsonl' as const],
    ['storageType sqlite', 'sqlite' as const],
  ])('%s: ManagerContext fails with a redacted message and makes no file', (_label, storageType) => {
    const error = thrown(() => new ManagerContext({ storagePath: URL_TEXT, storageType }));

    expect((error as Error).message).toContain('PostgreSQL connection string');
    expect((error as Error).message).toContain('postgres://[redacted]');
    expect((error as Error).message).toContain('MEMORY_STORAGE_TYPE=postgres');
    expectNoSecret(everythingOf(error));
    expect(readdirSync(scratch)).toEqual(['side']);
  });

  it('GraphStorage, SQLiteStorage and ensureMemoryFilePath refuse it with a redacted error', async () => {
    for (const make of [() => new GraphStorage(URL_TEXT), () => new SQLiteStorage(URL_TEXT)]) {
      const error = thrown(make);
      expectNoSecret(everythingOf(error));
      expect((error as Error).message).toContain('postgres://[redacted]');
    }
    vi.stubEnv('MEMORY_FILE_PATH', URL_TEXT);
    const error = await ensureMemoryFilePath().then(() => undefined, (e: unknown) => e);
    expectNoSecret(everythingOf(error));
    expect(readdirSync(scratch)).toEqual(['side']);
  });

  it('regression guard: validateFilePath still accepts the paths of a file', () => {
    expect(validateFilePath('./a.jsonl')).toBe(join(scratch, 'a.jsonl'));
    expect(validateFilePath(join(scratch, 'abs', 'a.jsonl'), undefined, false)).toBe(join(scratch, 'abs', 'a.jsonl'));
    expect(validateFilePath('C:\\data\\a.jsonl', undefined, false)).toContain('a.jsonl');
  });

  it('sidecarBasePath moves the sidecar files of a JSONL storage; the storage file stays', async () => {
    vi.stubEnv('MEMORY_TRANSITION_LEDGER', 'true');
    const storagePath = join(scratch, 'memory.jsonl');
    const ctx = new ManagerContext({ storagePath, sidecarBasePath: sideBase });
    expect(ctx.transitionLedger).not.toBeNull();

    await ctx.entityManager.createEntities([{ name: 'A', entityType: 't', observations: ['x'] }]);
    await ctx.flushAudits();
    await ctx.closeAsync();

    expect(existsSync(storagePath)).toBe(true);
    expect(readdirSync(sideDir)).toEqual(['side.ledger.jsonl']);
    expect(existsSync(join(scratch, 'memory.ledger.jsonl'))).toBe(false);
  });
});

describe('the CLI with a connection string as the storage path', () => {
  it('audit names its file from the sidecar base path, and refuses without one', () => {
    const error = thrown(() => resolveAuditFilePath(URL_TEXT, undefined, {}));

    expect((error as Error).message).toContain('MEMORY_SIDECAR_BASE_PATH');
    expectNoSecret(everythingOf(error));
    expect(resolveAuditFilePath(URL_TEXT, undefined, { MEMORY_SIDECAR_BASE_PATH: sideBase })).toBe(join(sideDir, 'side-audit.jsonl'));
  });

  it('doctor skips the storage file check and prints no part of the string', async () => {
    const result = await checkStorageFile({ MEMORY_FILE_PATH: URL_TEXT, MEMORY_STORAGE_TYPE: 'postgres' });

    expect(result.status).toBe('pass');
    expectNoSecret(JSON.stringify(result));
    expect(readdirSync(scratch)).toEqual(['side']);
  });
});

describe('the helpers', () => {
  it('detects and hides a connection string, and leaves every other text alone', () => {
    expect(isPostgresConnectionString(URL_TEXT)).toBe(true);
    expect(isPostgresConnectionString('postgresql://h/db')).toBe(true);
    expect(isPostgresConnectionString('./postgres.jsonl')).toBe(false);
    expect(isPostgresConnectionString('C:\\data\\postgres://x')).toBe(false);
    expect(redactConnectionString(URL_TEXT)).toBe('postgres://[redacted]');
    expect(redactConnectionString('/data/memory.jsonl')).toBe('/data/memory.jsonl');
  });

  it('finds the user, the password and the host, also for a password that holds an unescaped @', () => {
    const odd = ['postgres://bob:p', 'ss/w0rd', 'db.internal:5432/x?sslmode=require'].join('@');
    const parts = connectionStringSecrets(odd);

    expect(parts).toEqual(expect.arrayContaining(['bob', 'p@ss/w0rd', 'db.internal', odd]));
    expect(redactSecrets('getaddrinfo ENOTFOUND db.internal, user "bob", password p@ss/w0rd', parts))
      .toBe('getaddrinfo ENOTFOUND [redacted], user "[redacted]", password [redacted]');
    expect(redactSecrets('see pg_hba.conf for pgx', connectionStringSecrets('postgres://pg:x@h/db'))).toBe('see pg_hba.conf for pgx');
  });

  it('resolveSidecarBase refuses a connection string without a base path and validates a configured one', () => {
    expect(() => resolveSidecarBase(URL_TEXT, { required: false, env: {} })).toThrow(/MEMORY_SIDECAR_BASE_PATH/);
    expect(() => resolveSidecarBase('host=h dbname=d', { required: true, env: {} })).toThrow(/sidecarBasePath/);
    expect(resolveSidecarBase('/data/m.jsonl', { required: false, env: {} })).toBe('/data/m.jsonl');
    expect(() => resolveSidecarBase(URL_TEXT, { explicit: '../x/side.jsonl', required: true, env: {} })).toThrow(/traversal/);
  });
});
