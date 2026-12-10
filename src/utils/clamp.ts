/**
 * Numeric clamp helper for unit-interval scores.
 *
 * @module utils/clamp
 * @internal
 */

/**
 * Clamps a score to the range [0, 1]. Every non-finite input (NaN, +Infinity, -Infinity) gives 0, because a non-finite score is invalid input and must not become the strongest value.
 *
 * @param n - Score to clamp.
 * @returns The score inside [0, 1], or 0 for a non-finite input.
 */
export function clamp01(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
}
