/**
 * Timer limits
 *
 * @module utils/timerLimits
 * @internal Implementation helper: not part of the public API.
 */

/** Largest delay that a Node timer accepts. A larger delay fires at once. */
export const MAX_TIMER_MS = 2_147_483_647;
