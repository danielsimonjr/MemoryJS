/**
 * In-flight writes
 *
 * Counts the write calls of a storage from the call until the returned promise settles, so a close can wait for
 * the writes that were called before it.
 *
 * @module utils/inFlightWrites
 * @internal Implementation helper: not part of the public API.
 */

/** A counter of write calls that have not settled. */
export class InFlightWrites {
  #count = 0;
  #waiters: Array<() => void> = [];

  /**
   * Count `run()` until its promise settles.
   *
   * @param run - Starts the write and returns its promise.
   * @returns The promise of `run()`, unchanged.
   */
  track<T>(run: () => Promise<T> | T): Promise<T> {
    this.#count++;
    let result: Promise<T>;
    try {
      // A plain value or a synchronous throw becomes a settled promise, so the count always returns to 0.
      result = Promise.resolve(run());
    } catch (error) {
      result = Promise.reject(error);
    }
    const done = (): void => {
      if (--this.#count === 0) for (const wake of this.#waiters.splice(0)) wake();
    };
    result.then(done, done);
    return result;
  }

  /**
   * Wait until no counted write is pending.
   *
   * @returns A promise that never rejects.
   */
  whenIdle(): Promise<void> {
    if (this.#count === 0) return Promise.resolve();
    return new Promise<void>((resolve) => this.#waiters.push(resolve));
  }
}

/** Names of the write methods of a storage that a close waits for. */
export const TRACKED_WRITE_METHODS = [
  'saveGraph',
  'appendEntity',
  'appendEntities',
  'appendRelation',
  'appendRelations',
  'updateEntity',
  'updateEntities',
  'deleteEntities',
  'deleteRelations',
  'renameEntity',
  'compact',
] as const;

/**
 * Wrap each named async method of `proto` so that `writes(this)` counts its calls.
 *
 * @param proto - Prototype of the storage class.
 * @param writes - Returns the counter of an instance.
 */
export function trackWriteMethods(proto: object, writes: (self: object) => InFlightWrites): void {
  const target = proto as Record<string, unknown>;
  for (const name of TRACKED_WRITE_METHODS) {
    const original = target[name];
    if (typeof original !== 'function') continue;
    target[name] = function (this: object, ...args: unknown[]): Promise<unknown> {
      return writes(this).track(() => (original as (...a: unknown[]) => Promise<unknown>).apply(this, args));
    };
  }
}
