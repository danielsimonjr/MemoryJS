/**
 * Helpers for plain objects that are keyed by caller-supplied ids: an own-property lookup, the set
 * of ids that cannot be used as keys, and a scan of a JSON value for those ids.
 *
 * @module utils/ownValue
 * @internal Not re-exported from the utils barrel.
 */

/**
 * Ids that name `Object.prototype` members. An assignment to `record['__proto__']` sets the prototype
 * and creates no entry, so a plain object cannot hold data under these ids. Boundaries refuse them
 * as keys: the Recursa tool schemas and arguments, the start of a learning run, and the REST router
 * (query keys and body keys).
 */
export const UNSAFE_RECORD_KEYS: ReadonlySet<string> = new Set(['__proto__', 'constructor', 'prototype']);

/** One scan step: a value, its dotted path and its nesting depth. */
interface ScanItem {
  value: unknown;
  path: string;
  depth: number;
}

/** Result of {@link scanUnsafeKeys}: the first reserved key, or the first object deeper than the limit. */
export interface UnsafeKeyFinding {
  kind: 'reserved' | 'deep';
  path: string;
}

/**
 * Walk a JSON value without recursion, depth first in key order. Stops at the first reserved own
 * key (`__proto__`, `constructor`, `prototype`) or at the first object deeper than `maxDepth`.
 * Deep input fails closed, so no reserved key can hide below the scan.
 *
 * @param value - Value to scan.
 * @param path - Path of `value`.
 * @param depth - Depth of `value`.
 * @param maxDepth - Deepest object that is scanned.
 * @returns The finding, or `undefined` when there is none.
 */
export function scanUnsafeKeys(value: unknown, path: string, depth: number, maxDepth: number): UnsafeKeyFinding | undefined {
  const stack: ScanItem[] = [{ value, path, depth }];
  while (stack.length > 0) {
    const item = stack.pop()!;
    if (item.value === null || typeof item.value !== 'object') continue;
    if (item.depth > maxDepth) return { kind: 'deep', path: item.path };
    const keys = Object.keys(item.value);
    // Push in reverse so that keys are visited in order.
    for (let i = keys.length - 1; i >= 0; i--) {
      const key = keys[i]!;
      const here = item.path ? `${item.path}.${key}` : key;
      if (UNSAFE_RECORD_KEYS.has(key)) return { kind: 'reserved', path: here };
      stack.push({ value: (item.value as Record<string, unknown>)[key], path: here, depth: item.depth + 1 });
    }
  }
  return undefined;
}

/**
 * Store `value` under `key` as an own data property of `record`. A `__proto__` key becomes an own
 * entry, as `JSON.parse` makes it, and does not change the prototype.
 *
 * @param record - Plain object to write
 * @param key - Key to write
 * @param value - Value to store
 */
export function setOwnValue<T>(record: Record<string, T>, key: string, value: T): void {
  if (key === '__proto__') {
    Object.defineProperty(record, key, { value, writable: true, enumerable: true, configurable: true });
  } else {
    record[key] = value;
  }
}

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
