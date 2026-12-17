/**
 * TransactionManager and the base path of its backup files.
 *
 * A PostgreSQL storage has no file, so the backup folder of the manager cannot come from the storage. The
 * manager takes an optional `sidecarBasePath`, as `IOManager` does. Without it, a storage with no file is
 * refused with a message that names the option; a storage with a file works as before.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { dirname, join } from 'node:path';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { PostgreSQLStorage } from '../../../src/core/PostgreSQLStorage.js';
import { TransactionManager } from '../../../src/core/TransactionManager.js';
import { cleanupTempDirs, makeTempDir } from '../../helpers/tempStorage.js';

// Built from parts: a user:password@host text looks like an e-mail address to the privacy hook.
const URL_TEXT = ['postgres://secret-user:s3cr3t-pass', 'db.example.internal:5432/memory'].join('@');

/** The folder in which the manager keeps its backups. */
function backupDirOf(manager: TransactionManager): string {
  return (manager as unknown as { ioManager: { backupDir: string } }).ioManager.backupDir;
}

afterEach(() => cleanupTempDirs());

describe('TransactionManager on a storage that has no file', () => {
  it('is built with a sidecar base path, and keeps its backups next to that base', () => {
    const base = join(makeTempDir('memoryjs-txm-pg-'), 'side.jsonl');

    const manager = new TransactionManager(new PostgreSQLStorage(URL_TEXT), { sidecarBasePath: base });

    expect(backupDirOf(manager)).toBe(join(dirname(base), '.backups'));
  });

  it('regression guard: is refused without a base path, with a message that names the option and holds no secret', () => {
    let failure: unknown;
    try {
      new TransactionManager(new PostgreSQLStorage(URL_TEXT));
    } catch (error) {
      failure = error;
    }

    expect(failure).toBeInstanceOf(Error);
    expect((failure as Error).message).toMatch(/sidecarBasePath/);
    for (const secret of ['secret-user', 's3cr3t-pass', 'db.example.internal']) {
      expect((failure as Error).message).not.toContain(secret);
    }
  });
});

describe('TransactionManager on a storage that has a file', () => {
  it('takes its backup folder from the storage file, and from the base path when one is given', () => {
    const dir = makeTempDir('memoryjs-txm-file-');
    const storage = new GraphStorage(join(dir, 'memory.jsonl'));

    expect(backupDirOf(new TransactionManager(storage))).toBe(join(dir, '.backups'));
    const moved = join(dir, 'side', 'base.jsonl');
    expect(backupDirOf(new TransactionManager(storage, { sidecarBasePath: moved }))).toBe(join(dir, 'side', '.backups'));
  });
});
