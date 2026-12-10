/**
 * Query parser for phrase, wildcard, proximity, field and boolean search syntax.
 * @module search/QueryParser
 */

import type { QueryNode } from '../types/search.js';

const MAX_PATTERN_LENGTH = 200;
const MAX_WILDCARDS = 32;

/** A RegExp whose test and exec run a linear-time glob match instead of a backtracking pattern. */
class LinearWildcardRegExp extends RegExp {
  private readonly glob: string;

  constructor(pattern: string) {
    super('(?:)', 'i');
    this.glob = pattern.toLowerCase();
  }

  override test(text: string): boolean {
    const { glob } = this;
    const value = text.toLowerCase();
    let v = 0;
    let g = 0;
    let star = -1;
    let retry = -1;
    while (v < value.length) {
      if (glob[g] === '?' || glob[g] === value[v]) {
        g++;
        v++;
      } else if (glob[g] === '*') {
        star = g++;
        retry = v;
      } else if (star !== -1) {
        g = star + 1;
        v = ++retry;
      } else {
        return false;
      }
    }
    while (glob[g] === '*') g++;
    return g === glob.length;
  }

  override exec(text: string): RegExpExecArray | null {
    if (!this.test(text)) return null;
    const match = [text] as RegExpExecArray;
    match.index = 0;
    match.input = text;
    return match;
  }
}

function toWildcardRegExp(pattern: string): RegExp {
  if (pattern.length > MAX_PATTERN_LENGTH) {
    throw new Error(`Wildcard pattern too long (max ${MAX_PATTERN_LENGTH} characters, got ${pattern.length})`);
  }
  const collapsed = pattern.replace(/\*{2,}/g, '*');
  const count = collapsed.match(/[*?]/g)?.length ?? 0;
  if (count > MAX_WILDCARDS) throw new Error(`Too many wildcards (max ${MAX_WILDCARDS}, got ${count})`);
  return new LinearWildcardRegExp(collapsed);
}

/** Splits at an operator word outside quotes and parentheses; the word test sees the text from its position on. */
function splitByOperator(query: string, operator: string): string[] {
  const parts: string[] = [];
  const operatorAhead = new RegExp(`^${operator}\\b`, 'i');
  let current = '';
  let quoted = false;
  let depth = 0;
  for (let i = 0; i < query.length; i++) {
    const char = query[i];
    if (char === '"') quoted = !quoted;
    else if (char === '(') depth++;
    else if (char === ')') depth--;
    else if (!quoted && depth === 0 && operatorAhead.test(query.slice(i))) {
      parts.push(current.trim());
      current = '';
      i += operator.length - 1;
      continue;
    }
    current += char;
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

/** Splits on spaces outside quotes; a quoted run becomes one token, with a `~N` proximity suffix kept. */
function tokenize(query: string): string[] {
  const tokens: string[] = [];
  let current = '';
  let quoted = false;
  for (let i = 0; i < query.length; i++) {
    const char = query[i];
    if (char === '"') {
      if (quoted) {
        const proximity = /^~(\d+)/.exec(query.slice(i + 1));
        tokens.push(proximity ? `"${current}"~${proximity[1]}` : `"${current}"`);
        if (proximity) i += proximity[0].length;
        current = '';
      }
      quoted = !quoted;
    } else if (char === ' ' && !quoted) {
      if (current) tokens.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  if (current) tokens.push(current);
  return tokens;
}

const words = (text: string): string[] => text.toLowerCase().split(/\s+/);

function parseToken(token: string): QueryNode {
  const proximity = /^"(.+)"~(\d+)$/.exec(token);
  if (proximity) return { type: 'proximity', terms: words(proximity[1]), distance: parseInt(proximity[2], 10) };
  if (token.startsWith('"') && token.endsWith('"')) return { type: 'phrase', terms: words(token.slice(1, -1)) };
  const field = /^(\w+):(.+)$/.exec(token);
  if (field) return { type: 'field', field: field[1].toLowerCase(), query: parseToken(field[2]) };
  if (/[*?]/.test(token)) return { type: 'wildcard', pattern: token, regex: toWildcardRegExp(token) };
  return { type: 'term', value: token.toLowerCase() };
}

/** Parses search query strings into QueryNode trees. */
export class QueryParser {
  /** Parses a query string; OR binds weaker than AND, a leading NOT negates, and plain tokens join with AND. */
  parse(query: string): QueryNode {
    const text = query.trim();
    if (!text) return { type: 'term', value: '' };
    for (const operator of ['OR', 'AND'] as const) {
      const parts = splitByOperator(text, operator);
      if (parts.length > 1) return { type: 'boolean', operator, operands: parts.map(part => this.parse(part)) };
    }
    const negated = /^NOT\s+(.+)$/i.exec(text);
    if (negated) return { type: 'boolean', operator: 'NOT', operands: [this.parse(negated[1])] };
    const tokens = tokenize(text);
    return tokens.length === 1
      ? parseToken(tokens[0])
      : { type: 'boolean', operator: 'AND', operands: tokens.map(parseToken) };
  }

  /** Returns true when the query uses quotes, wildcards, a field prefix or a boolean operator. */
  hasAdvancedOperators(query: string): boolean {
    return /["*?]|\w+:|\b(?:AND|OR|NOT)\b/i.test(query);
  }
}

/** Returns true when the lowercased text holds the terms as consecutive words. */
export function matchesPhrase(text: string, terms: string[]): boolean {
  if (terms.length === 0) return false;
  const textWords = text.toLowerCase().split(/\s+/);
  for (let i = 0; i <= textWords.length - terms.length; i++) {
    if (terms.every((term, j) => textWords[i + j] === term)) return true;
  }
  return false;
}

/** Returns true when the pattern is a plain prefix such as `foo*`. */
export function isPrefixPattern(pattern: string): boolean {
  return pattern.indexOf('*') === pattern.length - 1 && !pattern.includes('?');
}

/** Returns true when the text starts with the pattern minus its last character, ignoring case. */
export function matchesPrefix(text: string, pattern: string): boolean {
  return text.toLowerCase().startsWith(pattern.slice(0, -1).toLowerCase());
}
