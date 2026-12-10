/**
 * Shared text format of the importable CSV and GraphML lists: an observation list or a tag list is one cell
 * that joins its items with `; `.
 *
 * @module features/csvFormat
 * @internal Not re-exported from a barrel.
 */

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
