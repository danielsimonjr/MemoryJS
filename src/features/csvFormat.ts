/**
 * Shared text format of the importable CSV and GraphML lists: an observation list or a tag list is one cell
 * that joins its items with `; `.
 *
 * @module features/csvFormat
 * @internal Not re-exported from a barrel.
 */

import type { Entity, Relation } from '../types/index.js';
import { escapeCsvCell } from '../utils/entityUtils.js';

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
  return items.map(item => item.replace(/[\\;]/g, '\\$&')).join('; ');
}

/**
 * Split list text at each semicolon that has no backslash in front of it. Each item is trimmed and an empty
 * item is dropped. `\\` reads as one backslash and `\;` as one semicolon; a backslash before any other
 * character stays as it is, so a list that an earlier release wrote (without escapes) reads as before,
 * except where it holds a literal `\\` or `\;`.
 */
export function splitList(text: string): string[] {
  const items: string[] = [];
  let item = '';
  const flush = (): void => {
    const trimmed = item.trim();
    if (trimmed) items.push(trimmed);
    item = '';
  };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (ch === '\\' && (next === '\\' || next === ';')) {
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
