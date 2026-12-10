/**
 * Per-key async serialization shared by the recursive learner and the learning trace.
 *
 * @module agent/learning/KeyedMutex
 * @internal Not re-exported from any barrel. `RecursiveDrive` re-exports it for the learner.
 */

/**
 * Serializes async work per key: calls for one run never interleave within this process.
 *
 * @example
 * ```ts
 * const mutex = new KeyedMutex();
 * await mutex.run(traceId, async () => { ... });
 * ```
 */
export class KeyedMutex {
  private readonly tails = new Map<string, Promise<unknown>>();

  /**
   * Run `fn` after every earlier call for the same key.
   *
   * @param key - Key (a run trace id).
   * @param fn - Work to run.
   * @returns What `fn` returns.
   */
  run<T>(key: string, fn: () => Promise<T>): Promise<T> {
    const previous = this.tails.get(key) ?? Promise.resolve();
    const run = previous.then(fn, fn);
    const settled = run.then(
      () => undefined,
      () => undefined,
    );
    this.tails.set(key, settled);
    void settled.then(() => {
      if (this.tails.get(key) === settled) this.tails.delete(key);
    });
    return run;
  }
}
