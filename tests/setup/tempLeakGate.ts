/**
 * Global setup: fail the run when a test leaves an entry in the temp folder.
 *
 * Setup makes one folder for this run and points `TMPDIR`, `TEMP` and `TMP` at it, so every
 * `tmpdir()` call in a test worker (and in a child process it starts) returns that folder. The
 * teardown lists what remains, removes the folder, and throws when the list is not empty, so
 * `vitest run` exits non-zero. A second run on the same machine writes into its own folder, so
 * it cannot add an entry to this run. Each entry in the message names the test file that
 * most likely made it.
 *
 * The folder name holds the pid of the run. Setup removes the run folders of earlier runs whose
 * process is gone (a run that was killed before its teardown). A run folder of a live process stays.
 *
 * Environment:
 * - `MEMORYJS_TEMP_LEAK_IGNORE`: comma-separated name prefixes the gate skips, besides the `tsx`
 *   loader folder.
 */
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  attributeEntry,
  leftoverEntries,
  pruneDeadRunDirs,
  readTestSources,
  runDirStem,
  toolFolderNames,
} from '../helpers/tempLeaks.js';

const TEMP_VARS = ['TMPDIR', 'TEMP', 'TMP'] as const;

function ignorePrefixes(): string[] {
  return (process.env.MEMORYJS_TEMP_LEAK_IGNORE ?? '')
    .split(',')
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
}

export default function setup(): () => void {
  const parent = tmpdir();
  pruneDeadRunDirs(parent);
  const runDir = mkdtempSync(join(parent, runDirStem(process.pid)));
  const saved = new Map<string, string | undefined>(TEMP_VARS.map((v) => [v, process.env[v]]));
  for (const v of TEMP_VARS) process.env[v] = runDir;
  const repoRoot = fileURLToPath(new URL('../../', import.meta.url));
  const testsDir = fileURLToPath(new URL('../', import.meta.url));

  return () => {
    for (const [v, value] of saved) {
      if (value === undefined) delete process.env[v];
      else process.env[v] = value;
    }
    const leaked = leftoverEntries(runDir, ignorePrefixes(), toolFolderNames());
    const sources = leaked.length > 0 ? readTestSources(testsDir, repoRoot) : [];
    const lines = leaked.map((name) => {
      const makers = attributeEntry(name, sources);
      return `${name} (${makers.length > 0 ? `made by ${makers.join(' or ')}` : 'maker unknown'})`;
    });
    rmSync(runDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    if (leaked.length > 0) {
      throw new Error(`${leaked.length} temp entr${leaked.length === 1 ? 'y' : 'ies'} left in the run folder after the run: ${lines.join('; ')}`);
    }
  };
}
