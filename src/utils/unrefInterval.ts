import { logger } from './logger.js';

/** Mutable interval handle shared by scheduler start/stop helpers. */
export interface IntervalRunState {
  running: boolean;
  intervalId?: ReturnType<typeof setInterval>;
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
      Promise.resolve(tick()).catch(failed);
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
