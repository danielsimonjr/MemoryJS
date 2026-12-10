/**
 * Own-property lookup for plain objects that are keyed by caller-supplied ids.
 *
 * @module utils/ownValue
 * @internal Not re-exported from the utils barrel.
 */

/**
 * Value stored under `key` as an own property of `record`. A key that names an inherited member,
 * such as `constructor` or `__proto__`, reads as absent.
 *
 * @param record - Plain object keyed by id, or `undefined`
 * @param key - Id to look up
 * @returns The own value, or `undefined` when `record` has no own entry for `key`
 */
export function ownValue<T>(record: Readonly<Record<string, T>> | undefined, key: string): T | undefined {
  return record !== undefined && Object.hasOwn(record, key) ? record[key] : undefined;
}
