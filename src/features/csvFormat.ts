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
import { isUtcDateTime, VISIBILITY_WINDOW_DATE_MESSAGE } from '../utils/visibilityWindow.js';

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

const JOIN_LIST_SPECIAL = /[\\;]|^\s|\s$/;
const ASCII_WS_RE = /\s/;

function escapeListItem(item: string): string {
  if (!JOIN_LIST_SPECIAL.test(item)) return item;
  return item.replace(/[\\;]/g, '\\$&').replace(/^\s+|\s+$/g, edge => edge.replace(/\s/g, '\\$&'));
}

function formatAccessControlItem(item: unknown): string {
  return typeof item === 'string' ? item : JSON.stringify(item);
}

/** One entity row of the importable CSV: guarded and quoted cells, lists joined by `joinList`. */
export function csvEntityRow(entity: Entity): string {
  // Each value is read and escaped in turn, so a throwing getter or `toString` hits at the same step as before.
  const observationsStr = joinList(entity.observations);
  const tagsStr = entity.tags ? joinList(entity.tags) : '';
  const importanceStr = entity.importance !== undefined ? String(entity.importance) : '';
  const base =
    `${firstCell(entity.name)},${cell(entity.entityType)},${cell(observationsStr)},` +
    `${cell(entity.createdAt)},${cell(entity.lastModified)},${cell(tagsStr)},${cell(importanceStr)}`;
  const e = entity as unknown as Record<string, unknown>;
  if (
    e.agentId == null &&
    e.visibility == null &&
    e.allowedRoles == null &&
    e.visibleFrom == null &&
    e.visibleUntil == null
  ) {
    return `${base},,,,,`;
  }
  return (
    `${base},${cell(accessControlText(entity, 'agentId'))},${cell(accessControlText(entity, 'visibility'))},` +
    `${cell(accessControlText(entity, 'allowedRoles'))},${cell(accessControlText(entity, 'visibleFrom'))},` +
    `${cell(accessControlText(entity, 'visibleUntil'))}`
  );
}

/** The visibility levels that `VisibilityResolver` knows. */
export const VISIBILITY_LEVELS: ReadonlySet<string> = new Set(['private', 'team', 'org', 'shared', 'public']);

/**
 * The error text for an access-control value that `VisibilityResolver` cannot read, or `undefined` for a good value.
 * An unknown visibility or a window date in another form would change who can read the entity.
 */
export function accessControlValueError(field: AccessControlField, value: unknown): string | undefined {
  if (field === 'visibility' && !VISIBILITY_LEVELS.has(String(value))) {
    return `visibility: '${String(value)}' is not one of ${[...VISIBILITY_LEVELS].join(', ')}`;
  }
  if ((field === 'visibleFrom' || field === 'visibleUntil')
    && !isUtcDateTime(value)) {
    return `${field}: '${String(value)}' ${VISIBILITY_WINDOW_DATE_MESSAGE}`;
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
  if (ACCESS_CONTROL_LIST_FIELDS.has(field) && Array.isArray(value)) {
    const len = value.length;
    if (len === 0) return '';
    const texts = new Array<string>(len);
    for (let i = 0; i < len; i++) texts[i] = formatAccessControlItem(value[i]);
    return joinList(texts);
  }
  return formatAccessControlItem(value);
}

/** One relation row of the importable CSV. */
export function csvRelationRow(relation: Relation): string {
  return `${firstCell(relation.from)},${cell(relation.to)},${cell(relation.relationType)},${cell(relation.createdAt)},${cell(relation.lastModified)}`;
}

/**
 * Join list items with `; `. A backslash and a semicolon inside an item get a backslash in front, so
 * `splitList` can return the items unchanged. An item without these two characters keeps its bytes.
 */
export function joinList(items: readonly string[]): string {
  const len = items.length;
  if (len === 0) return '';
  if (len === 1) return escapeListItem(items[0]);
  let out = escapeListItem(items[0]);
  for (let i = 1; i < len; i++) {
    out += '; ' + escapeListItem(items[i]);
  }
  return out;
}

/** The list reader of a file without the format marker: split at every semicolon, trim, drop empty items. */
export const splitListLegacy = (text: string): string[] => {
  if (text.length === 0) return [];
  const items: string[] = [];
  let start = 0;
  for (;;) {
    const semi = text.indexOf(';', start);
    const end = semi === -1 ? text.length : semi;
    const trimmed = text.slice(start, end).trim();
    if (trimmed.length > 0) items.push(trimmed);
    if (semi === -1) break;
    start = semi + 1;
  }
  return items;
};

/**
 * Split list text at each semicolon that has no backslash in front of it. Each item is trimmed and an empty
 * item is dropped. `\\` reads as one backslash and `\;` as one semicolon; a backslash before any other
 * character stays as it is, so a list that an earlier release wrote (without escapes) reads as before,
 * except where it holds a literal `\\` or `\;`.
 */
export function splitList(text: string): string[] {
  const len = text.length;
  if (len === 0) return [];

  // Fast path: without backslashes, splitting is plain `;` slicing + trim.
  if (text.indexOf('\\') === -1) {
    return splitListLegacy(text);
  }

  const items: string[] = [];
  let item = '';
  let chunkStart = 0;
  let escaped: Set<number> | null = null; // positions in `item` of a white space character that had a backslash in front

  const flush = (flushEnd: number): void => {
    if (flushEnd > chunkStart) {
      item += text.slice(chunkStart, flushEnd);
    }
    if (item.length > 0) {
      if (escaped === null) {
        const trimmed = item.trim();
        if (trimmed.length > 0) items.push(trimmed);
      } else {
        let start = 0;
        let end = item.length;
        while (start < end && ASCII_WS_RE.test(item[start]) && !escaped.has(start)) start++;
        while (end > start && ASCII_WS_RE.test(item[end - 1]) && !escaped.has(end - 1)) end--;
        if (end > start) items.push(item.slice(start, end));
        escaped = null;
      }
      item = '';
    }
  };

  for (let i = 0; i < len; i++) {
    const code = text.charCodeAt(i);
    if (code === 92 /* '\\' */ && i + 1 < len) {
      const next = text[i + 1];
      const nextCode = next.charCodeAt(0);
      const isWs = nextCode === 32 || (nextCode >= 9 && nextCode <= 13) || (nextCode >= 160 && ASCII_WS_RE.test(next));
      if (nextCode === 92 || nextCode === 59 /* ';' */ || isWs) {
        if (i > chunkStart) item += text.slice(chunkStart, i);
        if (isWs) {
          if (escaped === null) escaped = new Set<number>();
          escaped.add(item.length);
        }
        item += next;
        i++;
        chunkStart = i + 1;
      }
    } else if (code === 59 /* ';' */) {
      flush(i);
      chunkStart = i + 1;
    }
  }
  flush(len);
  return items;
}
