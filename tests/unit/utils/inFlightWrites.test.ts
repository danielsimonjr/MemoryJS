/**
 * `InFlightWrites.track` counts a write until it settles, whatever `run()` does.
 */
import { describe, expect, it } from 'vitest';
import { InFlightWrites } from '../../../src/utils/inFlightWrites.js';

describe('InFlightWrites', () => {
  it('waits for a pending write and passes its value through', async () => {
    const writes = new InFlightWrites();
    let release!: (v: number) => void;
    const result = writes.track(() => new Promise<number>((resolve) => (release = resolve)));
    let idle = false;
    const waiting = writes.whenIdle().then(() => (idle = true));
    await Promise.resolve();
    expect(idle).toBe(false);
    release(7);
    await expect(result).resolves.toBe(7);
    await waiting;
  });

  it('a run() that returns a plain value: the value passes through and the count returns to 0', async () => {
    const writes = new InFlightWrites();
    await expect(writes.track(() => 5 as never)).resolves.toBe(5);
    await expect(writes.whenIdle()).resolves.toBeUndefined();
  });

  it('a run() that throws synchronously: the error passes through and the count returns to 0', async () => {
    const writes = new InFlightWrites();
    const error = new Error('sync failure');
    await expect(
      writes.track(() => {
        throw error;
      }),
    ).rejects.toBe(error);
    await expect(writes.whenIdle()).resolves.toBeUndefined();
  });
});
