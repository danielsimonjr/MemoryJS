/**
 * The temp-leak gate: a run writes into its own temp folder, and a leftover entry names its test file.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { existsSync, mkdirSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import {
  attributeEntry,
  isProcessAlive,
  leftoverEntries,
  pruneDeadRunDirs,
  runDirStem,
  testSlug,
  toolFolderNames,
  type TestSource,
} from '../../helpers/tempLeaks.js';
import { cleanupTempDirs, makeTempDir } from '../../helpers/tempStorage.js';

afterEach(() => cleanupTempDirs());

const sources: TestSource[] = [
  { file: 'tests/unit/core/Ledger.events.test.ts', slug: 'Ledger.events', text: "makeTempDir('memoryjs-ledger-')" },
  { file: 'tests/unit/core/Other.test.ts', slug: 'Other', text: "mkdtempSync(join(tmpdir(), 'memoryjs-other-'))" },
  { file: 'tests/helpers/tempStorage.ts', slug: 'tempStorage', text: "'memoryjs-other-'" },
];

describe('temp-leak gate', () => {
  it('points tmpdir() at a folder made for this run', () => {
    expect(basename(tmpdir())).toMatch(/^memoryjs-testrun-/);
  });

  it('makeTempDir puts the slug of the calling test file in the folder name', () => {
    const dir = makeTempDir('memoryjs-probe-');
    expect(basename(dir)).toMatch(/^memoryjs-probe-tempLeaks-[A-Za-z0-9]{6}$/);
  });

  it('testSlug drops the directory and the .test.ts ending', () => {
    expect(testSlug('C:/repo/tests/unit/core/Ledger.events.test.ts')).toBe('Ledger.events');
    expect(testSlug(undefined)).toBe('unknown');
  });

  it('names the test file of a folder made by makeTempDir', () => {
    expect(attributeEntry('memoryjs-jsonl-Ledger.events-AbC123', sources)).toEqual(['tests/unit/core/Ledger.events.test.ts']);
  });

  it('names the test file of a folder made with a literal prefix, never a helper', () => {
    expect(attributeEntry('memoryjs-other-Zz9Yy8', sources)).toEqual(['tests/unit/core/Other.test.ts']);
  });

  it('returns no file for a name that no test source holds', () => {
    expect(attributeEntry('unrelated-AbC123', sources)).toEqual([]);
  });

  it('names every test file that shares the stem of a leaked folder', () => {
    const twins: TestSource[] = [
      { file: 'tests/unit/core/X.close.test.ts', slug: 'X.close', text: '' },
      { file: 'tests/unit/core/context/X.close.test.ts', slug: 'X.close', text: '' },
    ];
    expect(attributeEntry('memoryjs-ctx-X.close-AbC123', twins)).toEqual([
      'tests/unit/core/X.close.test.ts',
      'tests/unit/core/context/X.close.test.ts',
    ]);
  });

  it('the run folder name holds the pid of the process that made it, and that process is alive', () => {
    const match = /^memoryjs-testrun-(\d+)-[A-Za-z0-9]{6}$/.exec(basename(tmpdir()));
    expect(match).not.toBeNull();
    expect(isProcessAlive(Number(match![1]))).toBe(true);
    expect(runDirStem(7)).toBe('memoryjs-testrun-7-');
  });

  describe('pruneDeadRunDirs', () => {
    it('removes the run folder of a dead process and nothing else', () => {
      const parent = makeTempDir('memoryjs-prune-');
      const dead = 'memoryjs-testrun-900001-AbCdEf';
      const live = 'memoryjs-testrun-4242-AbCdEf';
      const keep = ['memoryjs-testrun-foo', 'memoryjs-testrun-900001-AbCdEf.bak', 'memoryjs-testrun-900001-ab', 'other-900001-AbCdEf'];
      for (const name of [dead, live, ...keep]) mkdirSync(join(parent, name));
      writeFileSync(join(parent, dead, 'inner.txt'), 'x');

      const removed = pruneDeadRunDirs(parent, (pid) => pid === 4242);

      expect(removed).toEqual([dead]);
      expect(existsSync(join(parent, dead))).toBe(false);
      for (const name of [live, ...keep]) expect(existsSync(join(parent, name)), name).toBe(true);
    });

    it('leaves a file and a link that carry a run folder name, and never follows the link', () => {
      const parent = makeTempDir('memoryjs-prune-');
      const target = join(parent, 'target');
      mkdirSync(target);
      writeFileSync(join(target, 'precious.txt'), 'keep');
      symlinkSync(target, join(parent, 'memoryjs-testrun-900002-LinkAb'), 'junction');
      writeFileSync(join(parent, 'memoryjs-testrun-900003-FileAb'), 'a file');

      expect(pruneDeadRunDirs(parent, () => false)).toEqual([]);

      expect(existsSync(join(target, 'precious.txt'))).toBe(true);
      expect(existsSync(join(parent, 'memoryjs-testrun-900003-FileAb'))).toBe(true);
    });

    it('keeps a run folder of a live process, however old it is', () => {
      const parent = makeTempDir('memoryjs-prune-');
      mkdirSync(join(parent, runDirStem(process.pid) + 'AbCdEf'));

      expect(pruneDeadRunDirs(parent)).toEqual([]);
    });
  });

  it('skips only the exact folder of the tsx loader, so a test folder with the same stem is a leak', () => {
    const dir = makeTempDir('memoryjs-probe-');
    const [tool] = toolFolderNames();
    mkdirSync(join(dir, tool!));
    mkdirSync(join(dir, 'tsx-leaked-by-a-test'));
    expect(leftoverEntries(dir, [], toolFolderNames())).toEqual(['tsx-leaked-by-a-test']);
  });

  it('lists every leftover entry of the run folder, minus the ignored prefixes', () => {
    const dir = makeTempDir('memoryjs-probe-');
    mkdirSync(join(dir, 'left-dir'));
    writeFileSync(join(dir, 'left-file.tmp'), '');
    writeFileSync(join(dir, 'skip-me'), '');
    expect(leftoverEntries(dir, ['skip-'])).toEqual(['left-dir', 'left-file.tmp']);
    expect(leftoverEntries(join(dir, 'missing'))).toEqual([]);
  });
});
