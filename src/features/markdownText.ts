/**
 * Markdown-safe text for the Markdown export: a name, a type, an observation or a tag is written as literal
 * text. It never starts a heading, a list item, a code span, emphasis, a link, a table cell or raw HTML.
 *
 * @module features/markdownText
 * @internal Not re-exported from a barrel.
 */

// A backslash before ASCII punctuation, and each character that opens emphasis, a code span, a link or a table cell.
const MD_SPECIAL = /\\(?=[\x21-\x2F\x3A-\x40\x5B-\x60\x7B-\x7E])|[`*[\]|~]|(?<![A-Za-z0-9])_|_(?![A-Za-z0-9])|<(?=[A-Za-z/!?])|&(?=#?\w+;)/g;
const LINE_BREAKS = /\r\n|[\r\n\u0085\v\f\u2028\u2029]/g;

/**
 * Text that a Markdown renderer shows as written. Each line break becomes one space, so an item stays on one
 * line. A backslash gets a backslash in front of it when punctuation follows. The characters
 * `` ` * [ ] | ~ ``, an `_` at a word edge, a `<` that starts a tag and an `&` that starts an entity get a
 * backslash in front. A `#` at the start or at the end, a leading `-`, `+` or `>`, and a leading number
 * with `.` or `)` get one too, because they would make a heading, a list or a quote. Leading white space is
 * removed. Text without these characters keeps its bytes.
 */
export function mdText(text: string): string {
  return text
    .replace(LINE_BREAKS, ' ')
    .replace(/^\s+/, '')
    .replace(MD_SPECIAL, '\\$&')
    .replace(/^([#>+-])/, '\\$1')
    .replace(/^(\d+)([.)])(?=\s|$)/, '$1\\$2')
    .replace(/(^|\s)(#+)$/, '$1\\$2');
}

/**
 * A Markdown code span for `text`. The fence is one backtick longer than the longest run inside the text, and a
 * space pads a text that starts or ends with a backtick. Each line break becomes one space. Text without a
 * backtick is `` `text` ``.
 */
export function mdCode(text: string): string {
  const body = text.replace(LINE_BREAKS, ' ');
  if (body === '') return '` `'; // an empty code span is not Markdown; a span of one space is
  const longest = Math.max(0, ...(body.match(/`+/g) ?? []).map(run => run.length));
  const fence = '`'.repeat(longest + 1);
  const pad = body.startsWith('`') || body.endsWith('`') ? ' ' : '';
  return `${fence}${pad}${body}${pad}${fence}`;
}
