/**
 * The `bench` script runs the performance suite the supported way.
 *
 * `vitest.config.ts` excludes `tests/performance/**` from the default run unless `RUN_PERF` is
 * `'true'`. A script that starts vitest on that folder without the variable finds no test file.
 * `test:perf` sets the variable and turns file parallelism off, so `bench` must run `test:perf`.
 * The listing test asks vitest itself which performance files each setting selects, so it fails
 * when the config stops excluding the folder or stops honouring `RUN_PERF`.
 */
import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../../../', import.meta.url);
const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8')) as { scripts: Record<string, string> };

/** Performance test files that `vitest list` selects when `RUN_PERF` has the given value. */
function listedPerformanceFiles(runPerf: string | undefined): string[] {
  const env: NodeJS.ProcessEnv = { ...process.env, MEMORYJS_TEMP_LEAK_PREFIXES: 'no-such-prefix-' };
  delete env.RUN_PERF;
  if (runPerf !== undefined) env.RUN_PERF = runPerf;
  const vitest = fileURLToPath(new URL('node_modules/vitest/vitest.mjs', root));
  let stdout: string;
  try {
    stdout = execFileSync(process.execPath, [vitest, 'list', '--filesOnly', 'tests/performance'], {
      cwd: fileURLToPath(root),
      env,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (error) {
    // `vitest list` exits non-zero in some versions when no file matches.
    stdout = String((error as { stdout?: string }).stdout ?? '');
  }
  return stdout
    .split(/\r?\n/)
    .map((line) => line.trim().replaceAll('\\', '/'))
    .filter((line) => line.includes('tests/performance/') && line.endsWith('.test.ts'));
}

describe('bench script', () => {
  it('delegates to test:perf', () => {
    expect(pkg.scripts.bench).toBe('npm run test:perf');
  });

  it('test:perf sets RUN_PERF and runs files one at a time', () => {
    expect(pkg.scripts['test:perf']).toContain("RUN_PERF='true'");
    expect(pkg.scripts['test:perf']).toContain('--no-file-parallelism');
  });

  it('the default config selects no performance file and RUN_PERF=true selects them', () => {
    expect(listedPerformanceFiles(undefined)).toEqual([]);
    const perf = listedPerformanceFiles('true');
    expect(perf.length).toBeGreaterThan(0);
  }, 60_000);
});
