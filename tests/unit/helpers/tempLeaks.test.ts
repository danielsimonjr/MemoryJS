/**
 * The temp-leak gate: a run writes into its own temp folder, and a leftover entry names its test file.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { attributeEntry, leftoverEntries, testSlug, type TestSource } from '../../helpers/tempLeaks.js';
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

  it('lists every leftover entry of the run folder, minus the ignored prefixes', () => {
    const dir = makeTempDir('memoryjs-probe-');
    mkdirSync(join(dir, 'left-dir'));
    writeFileSync(join(dir, 'left-file.tmp'), '');
    writeFileSync(join(dir, 'skip-me'), '');
    expect(leftoverEntries(dir, ['skip-'])).toEqual(['left-dir', 'left-file.tmp']);
    expect(leftoverEntries(join(dir, 'missing'))).toEqual([]);
  });
});
