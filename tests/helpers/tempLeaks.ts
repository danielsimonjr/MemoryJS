/**
 * Pure helpers of the temp-leak gate (`tests/setup/tempLeakGate.ts`).
 *
 * The gate gives each run its own temp folder. These helpers list what a run left in it and
 * name the test file that most likely made each entry.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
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

/** Entries that remain in `dir`, sorted. A missing `dir` has none. */
export function leftoverEntries(dir: string, ignorePrefixes: readonly string[] = []): string[] {
  let names: string[];
  try {
    names = readdirSync(dir);
  } catch {
    return [];
  }
  return names.filter((n) => !ignorePrefixes.some((p) => n.startsWith(p))).sort();
}

/**
 * Test files that most likely made the temp entry `name`.
 *
 * A name from `makeTempDir` carries the slug of its test file (`<prefix><slug>-<random>`). Any other name
 * is matched by its literal prefix in the test sources, outside `tests/helpers` and `tests/setup`.
 * The result holds at most three files, best match first. An empty result means no file matched.
 */
export function attributeEntry(name: string, sources: readonly TestSource[]): string[] {
  const bySlug = sources
    .filter((s) => s.file.endsWith('.test.ts') && name.includes(`-${s.slug}-`))
    .sort((a, b) => b.slug.length - a.slug.length);
  if (bySlug.length > 0) return [bySlug[0]!.file];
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
