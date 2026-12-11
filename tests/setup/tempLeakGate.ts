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
 * Environment:
 * - `MEMORYJS_TEMP_LEAK_IGNORE`: comma-separated name prefixes the gate skips, besides the `tsx-` folder
 *   of the `tsx` loader.
 * - `MEMORYJS_TEST_RUN_STALE_HOURS`: age in hours after which setup removes the run folder of an
 *   earlier run that did not finish (default 24).
 */
import { mkdtempSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { attributeEntry, leftoverEntries, readTestSources } from '../helpers/tempLeaks.js';

const RUN_DIR_PREFIX = 'memoryjs-testrun-';
const DEFAULT_STALE_HOURS = 24;
const TEMP_VARS = ['TMPDIR', 'TEMP', 'TMP'] as const;

/** Folders that a tool of the run owns, not a test: the `tsx` loader keeps its cache and pipes in `tsx-<user>`. */
const TOOL_PREFIXES = ['tsx-'];

function ignorePrefixes(): string[] {
  const extra = (process.env.MEMORYJS_TEMP_LEAK_IGNORE ?? '')
    .split(',')
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
  return [...TOOL_PREFIXES, ...extra];
}

/** Remove run folders of earlier runs that did not finish. */
function pruneStaleRunDirs(parent: string): void {
  const hours = Number(process.env.MEMORYJS_TEST_RUN_STALE_HOURS ?? DEFAULT_STALE_HOURS);
  const cutoff = Date.now() - hours * 3600_000;
  for (const name of readdirSync(parent)) {
    if (!name.startsWith(RUN_DIR_PREFIX)) continue;
    const full = join(parent, name);
    try {
      if (statSync(full).mtimeMs < cutoff) rmSync(full, { recursive: true, force: true, maxRetries: 3, retryDelay: 50 });
    } catch {
      // A folder that is in use or already gone is not this gate's concern.
    }
  }
}

export default function setup(): () => void {
  const parent = tmpdir();
  pruneStaleRunDirs(parent);
  const runDir = mkdtempSync(join(parent, RUN_DIR_PREFIX));
  const saved = new Map<string, string | undefined>(TEMP_VARS.map((v) => [v, process.env[v]]));
  for (const v of TEMP_VARS) process.env[v] = runDir;
  const repoRoot = fileURLToPath(new URL('../../', import.meta.url));
  const testsDir = fileURLToPath(new URL('../', import.meta.url));

  return () => {
    for (const [v, value] of saved) {
      if (value === undefined) delete process.env[v];
      else process.env[v] = value;
    }
    const leaked = leftoverEntries(runDir, ignorePrefixes());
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
