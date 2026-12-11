/**
 * The rule that ties the `fireCount` of a prospective intention to its `maxFireCount`.
 * The create schema and the JSON import both apply it.
 *
 * @module utils/prospectiveFireCap
 * @internal Not re-exported from a barrel.
 */

/** The issue message for a `lifecycle.fireCount` that contradicts the `maxFireCount` of the same intention. */
export const FIRE_COUNT_CAP_MESSAGE =
  'fireCount contradicts maxFireCount: a pending or fired intention stays below it, an expired or cancelled one stays at or below it';

/** The path of the issue that names the contradicting count. */
export const FIRE_COUNT_CAP_PATH: readonly string[] = ['lifecycle', 'fireCount'];

/**
 * Whether a prospective lifecycle holds a `fireCount` that `ProspectiveMemoryManager` can never write for this cap.
 * The manager moves an intention to `expired` when its count reaches the cap, so a pending or fired intention stays
 * below the cap and an expired or cancelled one never goes above it. Without a cap, every count is possible.
 *
 * @param lifecycle - The `lifecycle` field of the intention, if it has one.
 * @param maxFireCount - The `maxFireCount` field of the intention, if it has one.
 * @returns `true` when the count contradicts the cap.
 */
export function contradictsFireCap(
  lifecycle: { status: string; fireCount: number } | undefined,
  maxFireCount: number | undefined,
): boolean {
  if (lifecycle === undefined || maxFireCount === undefined) return false;
  const staysBelowCap = lifecycle.status === 'pending' || lifecycle.status === 'fired';
  return staysBelowCap ? lifecycle.fireCount >= maxFireCount : lifecycle.fireCount > maxFireCount;
}
