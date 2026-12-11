import { logger } from './logger.js';

/** Mutable interval handle shared by scheduler start/stop helpers. */
export interface IntervalRunState {
  running: boolean;
  intervalId?: ReturnType<typeof setInterval>;
  /** Cycles that started and have not settled; {@link whenIntervalIdle} waits for them. */
  inFlight?: Set<Promise<unknown>>;
}

/** Remember a cycle of `state` until it settles. */
export function trackIntervalRun(state: IntervalRunState, run: Promise<unknown>): void {
  const inFlight = (state.inFlight ??= new Set());
  const settled = run.then(
    () => undefined,
    () => undefined,
  );
  inFlight.add(settled);
  void settled.then(() => inFlight.delete(settled));
}

/**
 * Wait until every cycle of `state` that started has settled.
 *
 * @returns A promise that never rejects.
 */
export async function whenIntervalIdle(state: IntervalRunState): Promise<void> {
  while (state.inFlight && state.inFlight.size > 0) await Promise.all([...state.inFlight]);
}

/** Starts the interval. Returns false when `state.running` was already true. */
export function beginUnrefInterval(
  state: IntervalRunState,
  intervalMs: number,
  tick: () => Promise<void> | void,
): boolean {
  if (state.running) {
    return false;
  }
  state.running = true;
  state.intervalId = setInterval(() => {
    // A tick that throws (for example a throwing onError callback) must not become an unhandled rejection.
    const failed = (error: unknown): void => logger.error('Scheduled interval tick failed:', error);
    try {
      trackIntervalRun(state, Promise.resolve(tick()).catch(failed));
    } catch (error) {
      failed(error);
    }
  }, intervalMs);
  state.intervalId.unref();
  return true;
}

/** Clears the interval and marks the run state as stopped. */
export function stopUnrefInterval(state: IntervalRunState): void {
  if (state.intervalId !== undefined) {
    clearInterval(state.intervalId);
    state.intervalId = undefined;
  }
  state.running = false;
}
