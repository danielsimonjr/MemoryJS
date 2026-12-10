/**
 * KeyedMutex: calls for one key run one after another, calls for different keys do not wait for
 * each other, and a rejected call does not stop the next call for its key. `RecursiveDrive`
 * re-exports the class, and `LearningTrace` serializes its flushes through it.
 */
import { describe, it, expect } from 'vitest';
import { KeyedMutex } from '../../../../src/agent/learning/KeyedMutex.js';
import { KeyedMutex as ReExported } from '../../../../src/agent/learning/RecursiveDrive.js';

/** A promise that the test settles by hand. */
function gate(): { promise: Promise<void>; open: () => void } {
  let open!: () => void;
  const promise = new Promise<void>((resolve) => {
    open = resolve;
  });
  return { promise, open };
}

describe('KeyedMutex', () => {
  it('is the class that RecursiveDrive re-exports', () => {
    expect(ReExported).toBe(KeyedMutex);
  });

  it('runs calls for one key in call order', async () => {
    const mutex = new KeyedMutex();
    const first = gate();
    const order: string[] = [];
    const a = mutex.run('k', async () => {
      order.push('a:start');
      await first.promise;
      order.push('a:end');
      return 'a';
    });
    const b = mutex.run('k', async () => {
      order.push('b:start');
      return 'b';
    });
    await Promise.resolve();
    expect(order).toEqual(['a:start']);
    first.open();
    expect(await Promise.all([a, b])).toEqual(['a', 'b']);
    expect(order).toEqual(['a:start', 'a:end', 'b:start']);
  });

  it('does not make one key wait for another', async () => {
    const mutex = new KeyedMutex();
    const blocked = gate();
    const slow = mutex.run('slow', () => blocked.promise);
    expect(await mutex.run('fast', async () => 'done')).toBe('done');
    blocked.open();
    await slow;
  });

  it('runs the next call for a key after a call rejected', async () => {
    const mutex = new KeyedMutex();
    const failing = mutex.run('k', async () => {
      throw new Error('boom');
    });
    const next = mutex.run('k', async () => 'after');
    await expect(failing).rejects.toThrow('boom');
    expect(await next).toBe('after');
  });
});
