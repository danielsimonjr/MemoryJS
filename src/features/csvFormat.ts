/**
 * Shared text format of the importable CSV and GraphML lists: an observation list or a tag list is one cell
 * that joins its items with `; `.
 *
 * @module features/csvFormat
 * @internal Not re-exported from a barrel.
 */

import type { Entity, Relation } from '../types/index.js';
import { escapeCsvCell } from '../utils/entityUtils.js';
import { ValidationError } from '../utils/errors.js';

/**
 * Version of the CSV and GraphML format that this module writes.
 * - Version 2 escapes the lists and guards the cells against spreadsheet formulas.
 * - Version 3 adds the access-control fields (`ACCESS_CONTROL_FIELDS`).
 */
export const FORMAT_VERSION = 3;
/** The first version with escaped lists and guarded cells. A reader reads them from this version on. */
export const LIST_ESCAPE_VERSION = 2;
/** The first version that carries the access-control fields. */
export const ACCESS_CONTROL_VERSION = 3;

/**
 * The entity fields that decide who can read a memory (`VisibilityResolver`). Every importable format carries them,
 * so an export and an import keep each restriction.
 */
export const ACCESS_CONTROL_FIELDS = ['agentId', 'visibility', 'allowedRoles', 'visibleFrom', 'visibleUntil'] as const;
/** One access-control field. */
export type AccessControlField = typeof ACCESS_CONTROL_FIELDS[number];
/** The access-control fields that hold a list of strings. */
export const ACCESS_CONTROL_LIST_FIELDS: ReadonlySet<AccessControlField> = new Set(['allowedRoles']);
/** First line of every CSV that the writer writes: it tells the reader to undo the list escapes and the formula guard. */
export const CSV_FORMAT_MARKER = `# memoryjs-csv v${FORMAT_VERSION}`;
/** A CSV format marker line; the capture is the version number. */
export const CSV_FORMAT_MARKER_PATTERN = /^# memoryjs-csv v(\d+)$/;
/** Key id of the GraphML graph-level data element that holds `FORMAT_VERSION`. */
export const GRAPHML_FORMAT_KEY = 'g0';
/** `attr.name` of the GraphML key `GRAPHML_FORMAT_KEY`; the reader takes the marker only from a key with this name. */
export const GRAPHML_FORMAT_NAME = 'memoryjs_format';

/** Warning for a format marker with a version above `FORMAT_VERSION`; the reader then reads the file as `FORMAT_VERSION`. */
export const newerFormatWarning = (format: 'CSV' | 'GraphML', version: string): string =>
  `${format} format version ${version} is newer than version ${FORMAT_VERSION}; the file is read as version ${FORMAT_VERSION}`;

/** Header line of the entity section of a version 1 or 2 CSV. */
export const CSV_ENTITY_HEADER_V2 = 'name,entityType,observations,createdAt,lastModified,tags,importance';
/** Header line of the entity section of the importable CSV: the version 2 columns, then the access-control fields. */
export const CSV_ENTITY_HEADER = `${CSV_ENTITY_HEADER_V2},${ACCESS_CONTROL_FIELDS.join(',')}`;
/** Header line of the relation section of the importable CSV. */
export const CSV_RELATION_HEADER = 'from,to,relationType,createdAt,lastModified';

const cell = (value: string | undefined): string => escapeCsvCell(value);
// The importer reads a record that starts with `#` as a comment, so a first cell like that is quoted.
const firstCell = (value: string): string => escapeCsvCell(value, { alwaysQuote: String(value).startsWith('#') });

/** One entity row of the importable CSV: guarded and quoted cells, lists joined by `joinList`. */
export function csvEntityRow(entity: Entity): string {
  // Each value is read and escaped in turn, so a throwing getter or `toString` hits at the same step as before.
  const observationsStr = joinList(entity.observations);
  const tagsStr = entity.tags ? joinList(entity.tags) : '';
  const importanceStr = entity.importance !== undefined ? String(entity.importance) : '';
  return [
    firstCell(entity.name), cell(entity.entityType), cell(observationsStr), cell(entity.createdAt),
    cell(entity.lastModified), cell(tagsStr), cell(importanceStr),
    ...ACCESS_CONTROL_FIELDS.map(field => cell(accessControlText(entity, field))),
  ].join(',');
}

/** The visibility levels that `VisibilityResolver` knows. */
export const VISIBILITY_LEVELS: ReadonlySet<string> = new Set(['private', 'team', 'org', 'shared', 'public']);
/** A UTC date-time in the one form that `VisibilityResolver` compares as text. */
const UTC_DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,9})?Z$/;

/**
 * The error text for an access-control value that `VisibilityResolver` cannot read, or `undefined` for a good value.
 * An unknown visibility or a window date in another form would change who can read the entity.
 */
export function accessControlValueError(field: AccessControlField, value: unknown): string | undefined {
  if (field === 'visibility' && !VISIBILITY_LEVELS.has(String(value))) {
    return `visibility: '${String(value)}' is not one of ${[...VISIBILITY_LEVELS].join(', ')}`;
  }
  if ((field === 'visibleFrom' || field === 'visibleUntil')
    && (typeof value !== 'string' || !UTC_DATE_TIME.test(value) || Number.isNaN(Date.parse(value)))) {
    return `${field}: '${String(value)}' is not a UTC date-time such as 2026-01-02T03:04:05.000Z`;
  }
  return undefined;
}

/**
 * True when an entity is not open to every reader: it has a visibility other than `public`, a role list, a
 * visibility window, or an owner and no visibility (which `VisibilityResolver` reads as `private`).
 */
export function isRestricted(entity: Entity): boolean {
  const e = entity as unknown as Record<string, unknown>;
  const roles = e.allowedRoles;
  if (Array.isArray(roles) && roles.length > 0) return true;
  if (e.visibleFrom != null || e.visibleUntil != null) return true;
  if (e.visibility != null) return e.visibility !== 'public';
  return e.agentId != null;
}

/** The most entity names that the refusal of a restricted export lists. */
const MAX_LISTED_NAMES = 10;

/**
 * Refuse an export of restricted entities (`isRestricted`) into a format whose readers can drop each restriction:
 * a format with no access-control fields, and CSV or GraphML, which the 5.3 reader imports without the fields.
 *
 * @param entities - The entities to export.
 * @param format - The name of the format, for the error text.
 * @param includeRestricted - `true` to export the restricted entities all the same.
 * @throws ValidationError - When an entity is restricted and `includeRestricted` is not `true`; the text names the
 *   first entities and the option.
 */
export function assertExportable(entities: Iterable<Entity>, format: string, includeRestricted: boolean | undefined): void {
  if (includeRestricted === true) return;
  const names: string[] = [];
  let count = 0;
  for (const entity of entities) {
    if (!isRestricted(entity)) continue;
    if (names.length < MAX_LISTED_NAMES) names.push(entity.name);
    count++;
  }
  if (count === 0) return;
  const more = count > names.length ? ` and ${count - names.length} more` : '';
  throw new ValidationError(
    `${count} restricted entit${count === 1 ? 'y' : 'ies'} (${names.map(n => JSON.stringify(n)).join(', ')}${more}) ` +
      `cannot be exported as ${format}: a reader of the file can drop the restriction. ` +
      'Pass includeRestricted: true to export them all the same.',
    names.map(n => `entity: ${n}`),
  );
}

/** Text of one access-control field for a CSV cell or a GraphML data element; `undefined` when the field is absent. */
export function accessControlText(entity: Entity, field: AccessControlField): string | undefined {
  const value = (entity as unknown as Record<string, unknown>)[field];
  if (value === undefined || value === null) return undefined;
  const text = (item: unknown): string => (typeof item === 'string' ? item : JSON.stringify(item));
  if (ACCESS_CONTROL_LIST_FIELDS.has(field) && Array.isArray(value)) return joinList(value.map(text));
  return text(value);
}

/** One relation row of the importable CSV. */
export function csvRelationRow(relation: Relation): string {
  return [
    firstCell(relation.from), cell(relation.to), cell(relation.relationType),
    cell(relation.createdAt), cell(relation.lastModified),
  ].join(',');
}

/**
 * Join list items with `; `. A backslash and a semicolon inside an item get a backslash in front, so
 * `splitList` can return the items unchanged. An item without these two characters keeps its bytes.
 */
export function joinList(items: readonly string[]): string {
  return items
    .map(item => item.replace(/[\\;]/g, '\\$&').replace(/^\s+|\s+$/g, edge => edge.replace(/\s/g, '\\$&')))
    .join('; ');
}

/** The list reader of a file without the format marker: split at every semicolon, trim, drop empty items. */
export const splitListLegacy = (text: string): string[] => text.split(';').map(item => item.trim()).filter(item => item);

/**
 * Split list text at each semicolon that has no backslash in front of it. Each item is trimmed and an empty
 * item is dropped. `\\` reads as one backslash and `\;` as one semicolon; a backslash before any other
 * character stays as it is, so a list that an earlier release wrote (without escapes) reads as before,
 * except where it holds a literal `\\` or `\;`.
 */
export function splitList(text: string): string[] {
  const items: string[] = [];
  let item = '';
  let escaped = new Set<number>(); // positions in `item` of a white space character that had a backslash in front
  const flush = (): void => {
    let start = 0;
    let end = item.length;
    while (start < end && /\s/.test(item[start]) && !escaped.has(start)) start++;
    while (end > start && /\s/.test(item[end - 1]) && !escaped.has(end - 1)) end--;
    if (end > start) items.push(item.slice(start, end));
    item = '';
    escaped = new Set();
  };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (ch === '\\' && next !== undefined && (next === '\\' || next === ';' || /\s/.test(next))) {
      if (/\s/.test(next)) escaped.add(item.length);
      item += next;
      i++;
    } else if (ch === ';') {
      flush();
    } else {
      item += ch;
    }
  }
  flush();
  return items;
}
