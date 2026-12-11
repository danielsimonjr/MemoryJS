/**
 * Decay Scheduler
 *
 * Schedules periodic decay and forget operations for autonomous
 * memory management. Memories are periodically processed and
 * weak ones forgotten without manual intervention.
 *
 * @module agent/DecayScheduler
 */

import type { DecayResult, ForgetResult, ForgetOptions } from '../types/agent-memory.js';
import type { DecayEngine } from './DecayEngine.js';
import { logger } from '../utils/logger.js';
import { fillDefaults } from '../utils/fillDefaults.js';
import { beginUnrefInterval, stopUnrefInterval, trackIntervalRun, whenIntervalIdle, type IntervalRunState } from '../utils/unrefInterval.js';

// Re-export for convenience
export type { DecayResult, ForgetResult } from '../types/agent-memory.js';

/**
 * Configuration for scheduled decay.
 */
export interface DecaySchedulerConfig {
  /** Interval between decay runs in milliseconds (default: 1 hour) */
  decayIntervalMs?: number;
  /** Enable automatic forgetting after decay analysis */
  autoForget?: boolean;
  /** Options for forget operations when autoForget is enabled */
  forgetOptions?: ForgetOptions;
  /** Callback when decay analysis completes */
  onDecayComplete?: (result: DecayResult) => void;
  /** Callback when forget operation completes */
  onForgetComplete?: (result: ForgetResult) => void;
  /** Callback when an error occurs during a cycle */
  onError?: (error: Error) => void;
}

/**
 * Result of a manual decay cycle run.
 */
export interface DecayCycleResult {
  /** Decay analysis results */
  decay: DecayResult;
  /** Forget operation results (if autoForget enabled) */
  forget?: ForgetResult;
}

/**
 * Defaults for the scheduler config, hoisted out of the constructor.
 */
const DEFAULT_DECAY_SCHEDULER_CONFIG: Required<Pick<DecaySchedulerConfig, 'decayIntervalMs' | 'autoForget'>> = {
  decayIntervalMs: 60 * 60 * 1000,
  autoForget: false,
};

/**
 * Schedules periodic decay and forget operations.
 *
 * The DecayScheduler runs decay analysis at configurable intervals
 * and optionally forgets weak memories automatically. This enables
 * autonomous memory management mimicking natural forgetting processes.
 *
 * Key features:
 * - Configurable decay interval
 * - Optional auto-forget after decay
 * - Callbacks for monitoring decay/forget operations
 * - Manual cycle execution via runNow()
 *
 * @example
 * ```typescript
 * const scheduler = new DecayScheduler(decayEngine, {
 *   decayIntervalMs: 60 * 60 * 1000, // Hourly
 *   autoForget: true,
 *   forgetOptions: {
 *     effectiveImportanceThreshold: 0.1,
 *     excludeTags: ['important', 'permanent'],
 *   },
 *   onDecayComplete: (result) => {
 *     console.log(`Processed ${result.entitiesProcessed} entities`);
 *   },
 *   onForgetComplete: (result) => {
 *     console.log(`Forgot ${result.memoriesForgotten} memories`);
 *   },
 * });
 *
 * // Start scheduled decay
 * scheduler.start();
 *
 * // Later: stop scheduled decay
 * scheduler.stop();
 *
 * // Run a single cycle manually
 * const result = await scheduler.runNow();
 * ```
 */
export class DecayScheduler {
  private readonly decayEngine: DecayEngine;
  private readonly config: Required<
    Pick<DecaySchedulerConfig, 'decayIntervalMs' | 'autoForget'>
  > &
    Pick<
      DecaySchedulerConfig,
      'forgetOptions' | 'onDecayComplete' | 'onForgetComplete' | 'onError'
    >;
  private readonly intervalState: IntervalRunState = { running: false };

  constructor(decayEngine: DecayEngine, config: DecaySchedulerConfig = {}) {
    this.decayEngine = decayEngine;
    this.config = {
      ...fillDefaults(config, DEFAULT_DECAY_SCHEDULER_CONFIG),
      forgetOptions: config.forgetOptions,
      onDecayComplete: config.onDecayComplete,
      onForgetComplete: config.onForgetComplete,
      onError: config.onError,
    };
  }

  /**
   * Start the scheduled decay process.
   *
   * Begins periodic execution of decay cycles at the configured interval.
   * Also runs one cycle immediately on start.
   *
   * Multiple calls to start() are idempotent - only the first starts the scheduler.
   */
  start(): void {
    if (!beginUnrefInterval(this.intervalState, this.config.decayIntervalMs, () => this.runDecayCycle())) {
      return;
    }
    // A throwing onError callback must not become a silent or unhandled failure.
    trackIntervalRun(this.intervalState, this.runDecayCycle().catch((error: unknown) => logger.error('Scheduled interval tick failed:', error)));
  }

  /**
   * Wait until every scheduled cycle that started has settled. Call it after `stop()`.
   *
   * @returns A promise that never rejects.
   */
  whenIdle(): Promise<void> {
    return whenIntervalIdle(this.intervalState);
  }

  /**
   * Stop the scheduled decay process.
   *
   * Halts periodic execution. Any in-progress cycle will complete,
   * but no new cycles will be started.
   */
  stop(): void {
    stopUnrefInterval(this.intervalState);
  }

  /**
   * Check if scheduler is currently running.
   *
   * @returns True if the scheduler is active
   */
  isRunning(): boolean {
    return this.intervalState.running;
  }

  /**
   * Get the configured decay interval.
   *
   * @returns Interval in milliseconds
   */
  getInterval(): number {
    return this.config.decayIntervalMs;
  }

  /**
   * Run a single decay cycle.
   *
   * Called automatically by the scheduler, but can also be
   * invoked manually. Runs decay analysis and optionally
   * forgets weak memories.
   *
   * @internal
   */
  private async runDecayCycle(): Promise<void> {
    try {
      // The hooks are read from the config when each step ends, and are
      // called as methods of the config.
      await this.executeCycle({
        onDecay: (result) => this.config.onDecayComplete?.(result),
        onForget: (result) => this.config.onForgetComplete?.(result),
      });
    } catch (error) {
      if (this.config.onError) {
        this.config.onError(error instanceof Error ? error : new Error(String(error)));
      } else {
        // Default: log via logger facade if no error handler provided
        logger.error('Decay cycle error:', error);
      }
    }
  }

  /**
   * Run a decay cycle manually (on-demand).
   *
   * This method allows triggering a decay cycle outside of the
   * scheduled interval. Useful for:
   * - Testing
   * - User-initiated cleanup
   * - One-time decay operations
   *
   * Does not call `onDecayComplete`, `onForgetComplete` or `onError`; errors reject the promise.
   *
   * @returns Results of the decay cycle
   *
   * @example
   * ```typescript
   * const result = await scheduler.runNow();
   * console.log(`Processed: ${result.decay.entitiesProcessed}`);
   * if (result.forget) {
   *   console.log(`Forgot: ${result.forget.memoriesForgotten}`);
   * }
   * ```
   */
  async runNow(): Promise<DecayCycleResult> {
    return this.executeCycle({});
  }

  /**
   * Apply decay, then forget when enabled. `hooks.onDecay` runs right after
   * decay and before forgetting. `hooks.onForget` runs right after forgetting.
   * Hook return values are not awaited. Errors reject the returned promise.
   *
   * @internal
   */
  private async executeCycle(hooks: {
    onDecay?: (result: DecayResult) => void;
    onForget?: (result: ForgetResult) => void;
  }): Promise<DecayCycleResult> {
    const decay = await this.decayEngine.applyDecay();
    hooks.onDecay?.(decay);

    let forget: ForgetResult | undefined;
    if (this.config.autoForget && this.config.forgetOptions) {
      forget = await this.decayEngine.forgetWeakMemories(this.config.forgetOptions);
      hooks.onForget?.(forget);
    }

    return { decay, forget };
  }
}
