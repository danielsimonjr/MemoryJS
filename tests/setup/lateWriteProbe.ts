/**
 * Opt-in probe for writes that land after the test removed its temp folder.
 *
 * Run `MEMORYJS_LATE_WRITE_PROBE=20 bun run test`. The value is a delay in milliseconds. It delays every
 * async `fs` call that creates or writes inside the temp folder of the run, so a write that a test did not
 * wait for loses the race it wins on a quiet machine. `0` only observes. Without the variable this file
 * is not loaded.
 *
 * The probe records each top-level entry of the run folder that a test removes. A create, open for write,
 * write or append inside a removed entry afterwards is a late write, whether the call came after the removal
 * or the delay moved its start behind it: the test file fails with the operation, the path, the test name and
 * a stack, and the stack names the code that started the write. A test that makes the removed entry itself
 * again is not late. The probe covers the `fs` sync calls and the `fs.promises` calls. It does not cover the
 * callback calls, the streams, or a write through a file handle that was opened before.
 */
import fs from 'node:fs';
import { syncBuiltinESMExports } from 'node:module';
import { tmpdir } from 'node:os';
import { sep } from 'node:path';
import { afterAll, expect } from 'vitest';
import { toolFolderNames } from '../helpers/tempLeaks.js';

// A test that installs fake timers must not stop the probe: keep the real timer functions.
const realSetTimeout = globalThis.setTimeout.bind(globalThis);
const root = tmpdir();
const delayMs = Number(process.env.MEMORYJS_LATE_WRITE_PROBE ?? 0);
const removed = new Set<string>();
const late: string[] = [];

/** First path segment below the run folder, or null for a path outside it. */
function topEntry(p: unknown): string | null {
  if (typeof p !== 'string' || !p.toLowerCase().startsWith(`${root.toLowerCase()}${sep}`)) return null;
  const first = p.slice(root.length + 1).split(/[\\/]/)[0]!;
  return toolFolderNames().includes(first) ? null : first;
}

type Fn = (...args: unknown[]) => unknown;

/** True when `open` flags can create or change a file. The default and `r` only read. */
function opensForWrite(flags: unknown): boolean {
  return typeof flags === 'number' || (typeof flags === 'string' && /[wa+]/.test(flags));
}

function wrap(target: Record<string, unknown>, name: string, kind: 'remove' | 'create'): void {
  const original = target[name] as Fn;
  const isAsync = target === (fs.promises as unknown);
  const isOpen = name === 'open' || name === 'openSync';
  target[name] = function (this: unknown, ...args: unknown[]): unknown {
    const top = topEntry(args[0]);
    if (top === null) return original.apply(this, args);
    const isTop = String(args[0]).toLowerCase() === `${root}${sep}${top}`.toLowerCase();
    if (kind === 'remove' && isTop) removed.add(top);
    const writes = kind === 'create' && (!isOpen || opensForWrite(args[1]));
    const stack = writes ? new Error().stack?.split('\n').slice(2, 9).join('\n') : undefined;
    const testName = writes ? (expect.getState().currentTestName ?? '(between tests)') : '';
    let reported = false;
    // A write is late when its folder is gone. The check runs when the call is made and again when a delayed
    // call is about to start, so a write that was called before the removal and lands after it is caught too.
    // Making the removed folder itself again is on purpose and clears the record.
    const check = (): void => {
      if (!writes || reported || !removed.has(top)) return;
      if (isTop) {
        removed.delete(top);
        return;
      }
      reported = true;
      late.push(`${name} ${String(args[0])}\n  test: ${testName}\n${stack}`);
    };
    check();
    if (isAsync && delayMs > 0) {
      return new Promise((resolve) => realSetTimeout(resolve, delayMs)).then(() => {
        check();
        return original.apply(this, args);
      });
    }
    return original.apply(this, args);
  };
}

for (const name of ['rmSync', 'rmdirSync']) wrap(fs as never, name, 'remove');
for (const name of ['rm', 'rmdir']) wrap(fs.promises as never, name, 'remove');
for (const name of ['mkdirSync', 'writeFileSync', 'appendFileSync', 'openSync']) wrap(fs as never, name, 'create');
for (const name of ['mkdir', 'open', 'writeFile', 'appendFile']) wrap(fs.promises as never, name, 'create');
syncBuiltinESMExports();

afterAll(async () => {
  // Give a write that is still on its way time to start.
  await new Promise((resolve) => realSetTimeout(resolve, 100));
  if (late.length > 0) throw new Error(`${late.length} write(s) started after the temp folder was removed:\n${late.join('\n')}`);
});
