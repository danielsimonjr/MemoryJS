/**
 * Helpers for plain objects that are keyed by caller-supplied ids: an own-property lookup and the
 * set of ids that cannot be used as keys.
 *
 * @module utils/ownValue
 * @internal Not re-exported from the utils barrel.
 */

/**
 * Ids that name `Object.prototype` members. An assignment to `record['__proto__']` sets the prototype
 * and creates no entry, so a plain object cannot hold data under these ids. Boundaries refuse them
 * as keys: the Recursa tool schemas and the start of a learning run.
 */
export const UNSAFE_RECORD_KEYS: ReadonlySet<string> = new Set(['__proto__', 'constructor', 'prototype']);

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
