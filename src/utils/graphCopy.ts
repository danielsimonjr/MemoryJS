/**
 * Graph copy and ownership helpers.
 *
 * Storage caches hold plain JSON-shaped data (strings, numbers, booleans,
 * arrays and plain objects). Two ownership rules apply to graphs that a
 * storage hands out:
 *
 * - A mutation copy (`getGraphForMutation`, rollback copies) is fully
 *   independent. The caller owns every nested object.
 * - A read view (`loadGraph`) is borrowed from the live cache. The caller
 *   must not mutate it. Outside production the view is a deep-frozen copy,
 *   so an accidental mutation throws a TypeError.
 *
 * A write (`saveGraph` and the append methods) stores a copy of the objects
 * it gets. The caller keeps its objects, and no later write changes them.
 *
 * @module utils/graphCopy
 */
import { setOwnValue } from './ownValue.js';

/**
 * Deep-copy plain JSON-shaped data.
 *
 * Arrays and plain objects are copied recursively. `Date` values are copied.
 * Any other object (a class instance, Map, Set) is copied with
 * `structuredClone`. Measured at 10k entities and 20k relations, this copier
 * takes about 3 ms, and `structuredClone` of the same graph takes about 42 ms.
 *
 * @param value - Value to copy
 * @returns An independent copy that shares no objects with `value`
 */
export function deepCopyPlain<T>(value: T): T {
  if (value === null || typeof value !== 'object') {
    return value;
  }
  if (Array.isArray(value)) {
    const len = value.length;
    const out = new Array(len);
    for (let i = 0; i < len; i++) {
      const item = value[i];
      out[i] = item !== null && typeof item === 'object' ? deepCopyPlain(item) : item;
    }
    return out as T;
  }
  if (value instanceof Date) {
    return new Date(value.getTime()) as T;
  }
  const proto: unknown = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null) {
    return structuredClone(value);
  }
  const out: Record<string, unknown> = {};
  const record = value as Record<string, unknown>;
  const keys = Object.keys(record);
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i]!;
    const v = record[key];
    const copied = v !== null && typeof v === 'object' ? deepCopyPlain(v) : v;
    if (key === '__proto__') {
      setOwnValue(out, key, copied);
    } else {
      out[key] = copied;
    }
  }
  return out as T;
}

/**
 * Recursively freeze `value` and every nested object.
 *
 * @param value - Value to freeze in place
 * @returns The same value, now deep-frozen
 */
export function deepFreeze<T>(value: T): T {
  if (value === null || typeof value !== 'object' || Object.isFrozen(value)) {
    return value;
  }
  Object.freeze(value);
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      const item = value[i];
      if (item !== null && typeof item === 'object') deepFreeze(item);
    }
    return value;
  }
  const record = value as Record<string, unknown>;
  const keys = Object.keys(record);
  for (let i = 0; i < keys.length; i++) {
    const child = record[keys[i]!];
    if (child !== null && typeof child === 'object') deepFreeze(child);
  }
  return value;
}

/**
 * Return a deep copy of `value` in which every array and plain object is frozen. One pass copies and freezes, so a
 * read guard pays for one walk of the value. A `Date`, `Map` or `Set` is copied by `structuredClone` and is not
 * frozen inside: an entity read from storage holds none of them.
 *
 * @param value - A plain value, such as an entity or a relation
 * @returns The frozen copy
 */
export function frozenCopy<T>(value: T): T {
  if (value === null || typeof value !== 'object') {
    return value;
  }
  if (Array.isArray(value)) {
    const len = value.length;
    const out = new Array(len);
    for (let i = 0; i < len; i++) {
      const item = value[i];
      out[i] = item !== null && typeof item === 'object' ? frozenCopy(item) : item;
    }
    return Object.freeze(out) as T;
  }
  if (value instanceof Date) {
    return Object.freeze(new Date(value.getTime())) as T;
  }
  const proto: unknown = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null) {
    return deepFreeze(structuredClone(value));
  }
  const out: Record<string, unknown> = {};
  const record = value as Record<string, unknown>;
  const keys = Object.keys(record);
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i]!;
    const v = record[key];
    const copied = v !== null && typeof v === 'object' ? frozenCopy(v) : v;
    if (key === '__proto__') {
      setOwnValue(out, key, copied);
    } else {
      out[key] = copied;
    }
  }
  return Object.freeze(out) as T;
}

/**
 * True when read views must be guarded against mutation.
 *
 * The guard is on unless `NODE_ENV` is `production`. The environment is
 * read on each call, so a process can change it at runtime.
 */
export function isReadViewGuardEnabled(): boolean {
  return typeof process === 'undefined' || process.env?.NODE_ENV !== 'production';
}

/**
 * Return the read view of a live cached graph.
 *
 * In production this returns `live` itself (O(1), no copy). Outside
 * production it returns a deep-frozen copy, because storages update cached
 * entities in place and the live cache cannot be frozen.
 *
 * @param live - The storage's live cached graph
 * @returns The graph to hand to a `loadGraph` caller
 */
export function borrowGraphView<T extends object>(live: T): T {
  return isReadViewGuardEnabled() ? frozenCopy(live) : live;
}
