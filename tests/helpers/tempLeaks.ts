/**
 * Pure helpers of the temp-leak gate (`tests/setup/tempLeakGate.ts`).
 *
 * The gate gives each run its own temp folder. These helpers list what a run left in it and
 * name the test file that most likely made each entry.
 */
import { lstatSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { userInfo } from 'node:os';
import { basename, join, relative } from 'node:path';

/** One source file under `tests/`. `slug` is the file name without its `.test.ts` or `.ts` ending. */
export interface TestSource {
  readonly file: string;
  readonly slug: string;
  readonly text: string;
}

/** Name stem that identifies a test file inside a temp folder name. */
export function testSlug(testPath: string | undefined): string {
  if (!testPath) return 'unknown';
  return basename(testPath).replace(/\.test\.ts$|\.ts$/, '').replace(/[^A-Za-z0-9._-]/g, '_');
}

/** Read every `.ts` file under `testsDir`. A path is relative to `repoRoot`. */
export function readTestSources(testsDir: string, repoRoot: string): TestSource[] {
  const out: TestSource[] = [];
  const walk = (dir: string): void => {
    for (const name of readdirSync(dir)) {
      if (name === 'node_modules' || name === 'test-results') continue;
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name.endsWith('.ts')) {
        out.push({ file: relative(repoRoot, full).replace(/\\/g, '/'), slug: testSlug(full), text: readFileSync(full, 'utf8') });
      }
    }
  };
  walk(testsDir);
  return out;
}

/** Name stem of every run folder. */
export const RUN_DIR_PREFIX = 'memoryjs-testrun-';
const RUN_DIR_NAME = /^memoryjs-testrun-(\d+)-[A-Za-z0-9]{6}$/;

/** Stem for `mkdtemp`: `memoryjs-testrun-<pid>-`. The pid lets a later run tell a live run folder from a dead one. */
export function runDirStem(pid: number): string {
  return `${RUN_DIR_PREFIX}${pid}-`;
}

/** True when a process with this pid exists. A process that this user may not signal still counts as alive. */
export function isProcessAlive(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return (error as NodeJS.ErrnoException).code !== 'ESRCH';
  }
}

/**
 * Remove the run folders in `parent` whose process is gone (a run that was killed before its teardown).
 * A name must match `memoryjs-testrun-<pid>-<six characters>` exactly, and the entry must be a real folder:
 * a link, a file or any other name stays. A run folder whose process is alive stays, whatever its age.
 *
 * @returns The names that were removed.
 */
export function pruneDeadRunDirs(parent: string, alive: (pid: number) => boolean = isProcessAlive): string[] {
  const removed: string[] = [];
  let names: string[];
  try {
    names = readdirSync(parent);
  } catch {
    return removed;
  }
  for (const name of names) {
    const match = RUN_DIR_NAME.exec(name);
    if (match === null || alive(Number(match[1]))) continue;
    const full = join(parent, name);
    try {
      if (!lstatSync(full).isDirectory()) continue;
      rmSync(full, { recursive: true, force: true, maxRetries: 3, retryDelay: 50 });
      removed.push(name);
    } catch {
      // A folder that is in use or already gone is not this gate's concern.
    }
  }
  return removed;
}

/**
 * Folders that a tool of the run owns, not a test: the `tsx` loader keeps its cache and pipes in
 * `tsx-<user id>`, or `tsx-<user name>` where the platform has no user id. Exact names, so a test folder
 * that starts with `tsx-` is still a leak.
 */
export function toolFolderNames(): string[] {
  const id = typeof process.geteuid === 'function' ? process.geteuid() : userInfo().username;
  return [`tsx-${id}`];
}

/**
 * Entries that remain in `dir`, sorted. A missing `dir` has none.
 * `ignoreNames` match a whole name, `ignorePrefixes` match the start of a name.
 */
export function leftoverEntries(dir: string, ignorePrefixes: readonly string[] = [], ignoreNames: readonly string[] = []): string[] {
  let names: string[];
  try {
    names = readdirSync(dir);
  } catch {
    return [];
  }
  return names.filter((n) => !ignoreNames.includes(n) && !ignorePrefixes.some((p) => n.startsWith(p))).sort();
}

/**
 * Test files that most likely made the temp entry `name`.
 *
 * A name from `makeTempDir` carries the slug of its test file (`<prefix><slug>-<random>`). Any other name
 * is matched by its literal prefix in the test sources, outside `tests/helpers` and `tests/setup`.
 * The result holds at most three files, best match first. An empty result means no file matched.
 */
export function attributeEntry(name: string, sources: readonly TestSource[]): string[] {
  const bySlug = sources.filter((s) => s.file.endsWith('.test.ts') && name.includes(`-${s.slug}-`));
  if (bySlug.length > 0) {
    // Two test files can share a name stem (`core/X.test.ts` and `core/context/X.test.ts`): name them all.
    const best = Math.max(...bySlug.map((s) => s.slug.length));
    return bySlug.filter((s) => s.slug.length === best).map((s) => s.file).slice(0, 3);
  }
  const stem = name.replace(/[A-Za-z0-9]{6}$/, '').replace(/[0-9]+(\.[A-Za-z0-9]+)*$/, '');
  // A template literal such as `memoryjs-read-guard-${backend}-` leaves only its head in the source,
  // so shorten the stem at each '-' until a source holds it.
  for (let head = stem; head.length >= 8; head = head.slice(0, head.slice(0, -1).lastIndexOf('-') + 1)) {
    const hits = sources
      .filter((s) => !/^tests\/(helpers|setup)\//.test(s.file) && s.text.includes(head))
      .map((s) => s.file)
      .slice(0, 3);
    if (hits.length > 0) return hits;
  }
  return [];
}
