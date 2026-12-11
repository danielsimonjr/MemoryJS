/**
 * GitRunner.run after a timeout settles only after the child has exited. A child that outlives every kill
 * gives `timeout-alive`, never a plain `timeout`. A fake spawn and fake timers make the order exact.
 */

import { describe, it, expect, afterEach, vi } from 'vitest';
import { EventEmitter } from 'node:events';
import { PassThrough } from 'node:stream';
import { GitRunner, AmrGitError } from '../../../../src/features/amr/GitRunner.js';

/** A child that exits only when the test says so. It has no pid, so the kill spawns nothing. */
function fakeChild() {
  const child = Object.assign(new EventEmitter(), {
    pid: undefined,
    exitCode: null as number | null,
    signalCode: null as string | null,
    stdout: new PassThrough(),
    stderr: new PassThrough(),
    kill: vi.fn(() => true),
  });
  const exit = (): void => {
    child.signalCode = 'SIGKILL';
    child.emit('exit', null, 'SIGKILL');
    child.emit('close', null, 'SIGKILL');
  };
  return { child, exit };
}

afterEach(() => {
  vi.useRealTimers();
});

function runner(child: ReturnType<typeof fakeChild>['child']): GitRunner {
  const spawn = vi.fn(() => child) as never;
  return new GitRunner(process.cwd(), { timeoutMs: 100, killGraceMs: 50, spawn });
}

describe('GitRunner.run after a timeout', () => {
  it('waits past the grace period for a child that exits late, then rejects with timeout', async () => {
    vi.useFakeTimers();
    const { child, exit } = fakeChild();
    let outcome: unknown = 'pending';
    const run = runner(child).run(['status', '--porcelain']).then(
      () => (outcome = 'resolved'),
      (e: unknown) => (outcome = e),
    );
    await vi.advanceTimersByTimeAsync(100 + 50 + 10);
    // The child is alive after the first grace period: the caller is not told yet.
    expect(outcome).toBe('pending');
    exit();
    await run;
    expect(outcome).toBeInstanceOf(AmrGitError);
    expect((outcome as AmrGitError).code).toBe('timeout');
  });

  it('a child that outlives every kill gives timeout-alive', async () => {
    vi.useFakeTimers();
    const { child } = fakeChild();
    const run = runner(child).run(['status', '--porcelain']);
    const caught = run.catch((e: unknown) => e);
    await vi.advanceTimersByTimeAsync(100 + 3 * 50 + 10);
    const error = await caught;
    expect(error).toBeInstanceOf(AmrGitError);
    expect((error as AmrGitError).code).toBe('timeout-alive');
  });

  it('reports timeout-alive exactly after killAttempts grace periods, not one earlier or later', async () => {
    vi.useFakeTimers();
    const { child } = fakeChild();
    const spawn = vi.fn(() => child) as never;
    let outcome: unknown = 'pending';
    void new GitRunner(process.cwd(), { timeoutMs: 100, killGraceMs: 50, killAttempts: 2, spawn })
      .run(['status', '--porcelain'])
      .catch((e: unknown) => (outcome = e));
    await vi.advanceTimersByTimeAsync(100 + 2 * 50 - 1);
    expect(outcome).toBe('pending');
    await vi.advanceTimersByTimeAsync(1);
    expect((outcome as AmrGitError).code).toBe('timeout-alive');
  });
});
