/**
 * Global setup: fail the run when a test leaves a temp folder behind.
 *
 * Setup records the names in the OS temp dir. Teardown lists every new entry whose name has
 * a test prefix and throws, so `vitest run` exits non-zero. Set MEMORYJS_TEMP_LEAK_PREFIXES
 * (comma-separated) to change the prefixes.
 */
import { readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';

const DEFAULT_PREFIXES = 'memoryjs-,agentmem-,thread-pool-';

function prefixes(): string[] {
  return (process.env.MEMORYJS_TEMP_LEAK_PREFIXES ?? DEFAULT_PREFIXES)
    .split(',')
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
}

function testEntries(dir: string, wanted: string[]): Set<string> {
  return new Set(readdirSync(dir).filter((name) => wanted.some((p) => name.startsWith(p))));
}

export default function setup(): () => void {
  const dir = tmpdir();
  const wanted = prefixes();
  const before = testEntries(dir, wanted);
  return () => {
    const leaked = [...testEntries(dir, wanted)].filter((name) => !before.has(name)).sort();
    if (leaked.length > 0) {
      throw new Error(`${leaked.length} temp folder(s) left in ${dir} after the run: ${leaked.join(', ')}`);
    }
  };
}
