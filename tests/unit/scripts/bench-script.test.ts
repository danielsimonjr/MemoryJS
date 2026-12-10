/**
 * The `bench` script runs the performance suite the supported way.
 *
 * `vitest.config.ts` excludes `tests/performance/**` from the default run unless `RUN_PERF` is
 * `'true'`. A script that starts vitest on that folder without the variable finds no test file.
 * `test:perf` sets the variable and turns file parallelism off, so `bench` must run `test:perf`.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const root = new URL('../../../', import.meta.url);
const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8')) as { scripts: Record<string, string> };
const config = readFileSync(new URL('vitest.config.ts', root), 'utf8');

describe('bench script', () => {
  it('delegates to test:perf', () => {
    expect(pkg.scripts.bench).toBe('npm run test:perf');
  });

  it('test:perf sets RUN_PERF and runs files one at a time', () => {
    expect(pkg.scripts['test:perf']).toContain("RUN_PERF='true'");
    expect(pkg.scripts['test:perf']).toContain('--no-file-parallelism');
  });

  it('the default config excludes the performance folder unless RUN_PERF is true', () => {
    expect(config).toContain("process.env.RUN_PERF === 'true' ? [] : ['**/tests/performance/**']");
  });
});
