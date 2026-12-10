/**
 * Shared text format of the importable CSV and GraphML lists: an observation list or a tag list is one cell
 * that joins its items with `; `.
 *
 * @module features/csvFormat
 * @internal Not re-exported from a barrel.
 */

import type { Entity, Relation } from '../types/index.js';
import { escapeCsvCell } from '../utils/entityUtils.js';

/** Version of the list escaping and of the formula guard that this module writes. */
export const FORMAT_VERSION = 2;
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

/** Header line of the entity section of the importable CSV. */
export const CSV_ENTITY_HEADER = 'name,entityType,observations,createdAt,lastModified,tags,importance';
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
  ].join(',');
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
