/**
 * Object helper that drops keys whose value is `undefined`.
 *
 * @module utils/definedOnly
 * @internal
 */

/**
 * Drops the keys whose value is `undefined`, so optional fields pass `exactOptionalPropertyTypes`.
 *
 * @param obj - Object with possibly undefined values.
 * @returns A copy without the undefined keys.
 */
export function definedOnly<T extends object>(obj: T): Partial<T> {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined)) as Partial<T>;
}
