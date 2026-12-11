/**
 * The visibility window of an entity (`visibleFrom`, `visibleUntil`): one parser for `VisibilityResolver` and one
 * check for every write path.
 *
 * @module utils/visibilityWindow
 */

import { ValidationError } from './errors.js';

/** A UTC date-time such as `2026-01-02T03:04:05.000Z`, the one form that every write path accepts. */
const UTC_DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,9})?Z$/;

/** The message for a window date in another form. */
export const VISIBILITY_WINDOW_DATE_MESSAGE = 'must be a UTC date-time such as 2026-01-02T03:04:05.000Z';

/**
 * True when `value` is a UTC date-time that names a real instant.
 *
 * @param value - Any value.
 * @returns `true` for a string such as `2026-01-02T03:04:05.000Z`.
 */
export function isUtcDateTime(value: unknown): value is string {
  return typeof value === 'string' && UTC_DATE_TIME.test(value) && !Number.isNaN(Date.parse(value));
}

/**
 * The instant of one window bound: `undefined` when the bound is absent, `NaN` when it is present but not a UTC
 * date-time.
 *
 * @param value - The stored `visibleFrom` or `visibleUntil`.
 * @returns Milliseconds since the epoch, `undefined` or `NaN`.
 */
export function windowInstant(value: unknown): number | undefined {
  if (value === undefined || value === null) return undefined;
  return isUtcDateTime(value) ? Date.parse(value) : NaN;
}

/**
 * The error text for a window that no write may store, or `undefined` for a good window. A bound must be a UTC
 * date-time, and `visibleFrom` must not be later than `visibleUntil`.
 *
 * @param stored - The entity as it will be stored (for an update: the stored entity with the patch applied).
 * @returns The error text, or `undefined`.
 */
export function visibilityWindowError(stored: object): string | undefined {
  const entity = stored as { visibleFrom?: unknown; visibleUntil?: unknown };
  const from = windowInstant(entity.visibleFrom);
  const until = windowInstant(entity.visibleUntil);
  if (Number.isNaN(from)) return `visibleFrom: '${String(entity.visibleFrom)}' ${VISIBILITY_WINDOW_DATE_MESSAGE}`;
  if (Number.isNaN(until)) return `visibleUntil: '${String(entity.visibleUntil)}' ${VISIBILITY_WINDOW_DATE_MESSAGE}`;
  if (from !== undefined && until !== undefined && from > until) {
    return `visibleFrom '${String(entity.visibleFrom)}' is later than visibleUntil '${String(entity.visibleUntil)}'`;
  }
  return undefined;
}

/**
 * Refuse a write that would store a bad visibility window (`visibilityWindowError`).
 *
 * @param entity - The entity as it will be stored.
 * @param name - The entity name, for the error.
 * @throws ValidationError - When the window is bad.
 */
export function assertVisibilityWindow(entity: object, name: string): void {
  const error = visibilityWindowError(entity);
  if (error) throw new ValidationError(`Invalid visibility window of entity "${name}": ${error}`, [error]);
}
