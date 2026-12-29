/**
 * Search Algorithms
 *
 * Algorithms for search operations: Levenshtein distance for fuzzy matching
 * and TF-IDF for relevance scoring.
 *
 * @module utils/searchAlgorithms
 */

import { distanceBinary } from './distanceBinary.js';

type DistanceKernel = (a: string, b: string) => number;
let kernel: DistanceKernel | null | undefined;

function initializeKernel(): DistanceKernel | null {
  // Node exposes WebAssembly even when the TS project excludes the DOM library.
  const wasm = (globalThis as typeof globalThis & {
    WebAssembly?: {
      Module: new (bytes: Uint8Array) => object;
      Instance: new (module: object) => {
        exports: { memory: { buffer: ArrayBuffer }; distance: (m: number, n: number) => number };
      };
    };
  }).WebAssembly;
  if (!wasm) return null;
  try {
    const module = new wasm.Module(Buffer.from(distanceBinary, 'base64'));
    const { memory, distance } = new wasm.Instance(module).exports;
    // Fixed scratch space shared by synchronous calls. See tools/assembly/distance.ts.
    const units = new Uint16Array(memory.buffer, 1024, 320);
    return (a, b) => {
      for (let i = 0; i < a.length; i++) units[i] = a.charCodeAt(i);
      for (let i = 0; i < b.length; i++) units[a.length + i] = b.charCodeAt(i);
      return distance(a.length, b.length);
    };
  } catch {
    // Some hosts disable WebAssembly compilation. Cache the fallback.
    return null;
  }
}

// ==================== Levenshtein Distance ====================

/**
 * Calculate Levenshtein distance between two strings.
 *
 * Returns the minimum number of single-character edits needed to change
 * one word into another.
 *
 * **Algorithm**: For medium patterns and wide bands, use a single 64-bit
 * Myers bit vector in WebAssembly. Otherwise use space-optimized dynamic programming using only two rows.
 * Time complexity: O(m*n), Space complexity: O(min(m,n)).
 *
 * This optimization reduces memory usage from O(m*n) to O(min(m,n)) by
 * observing that each row only depends on the previous row.
 *
 * @param str1 - First string to compare
 * @param str2 - Second string to compare
 * @param maxDistance - Optional cutoff. Distances above it return maxDistance + 1.
 *   Restricts work to O(n * min(m, 2 * maxDistance + 1)) cells.
 * @returns Minimum number of edits, or the cutoff sentinel when exceeded
 *
 * @example
 * ```typescript
 * levenshteinDistance("kitten", "sitting"); // Returns 3
 * levenshteinDistance("hello", "hello");    // Returns 0
 * levenshteinDistance("abc", "");           // Returns 3
 * ```
 */
export function levenshteinDistance(
  str1: string,
  str2: string,
  maxDistance: number = Number.POSITIVE_INFINITY,
): number {
  const limit = Number.isFinite(maxDistance)
    ? Math.max(0, Math.floor(maxDistance)) : Number.POSITIVE_INFINITY;
  if (str1 === str2) return 0;
  if (str1.length > str2.length) [str1, str2] = [str2, str1];
  const m = str1.length;
  const n = str2.length;
  if (n - m > limit) return limit + 1;
  if (m === 0) return n;

  if (m >= 16 && m <= 64 && n <= 256 && limit >= 8) {
    if (kernel === undefined) kernel = initializeKernel();
    if (kernel) return Math.min(kernel(str1, str2), limit + 1);
  }

  let prev: number[] = new Array(m + 1).fill(Infinity);
  let curr: number[] = new Array(m + 1).fill(Infinity);
  for (let i = 0; i <= Math.min(m, limit); i++) prev[i] = i;

  for (let j = 1; j <= n; j++) {
    const start = Math.max(1, j - limit);
    const end = Math.min(m, j + limit);
    curr[0] = j <= limit ? j : Infinity;
    if (start > 1) curr[start - 1] = Infinity;
    let minimum = curr[0];
    // Only cells within the requested edit distance can reach an accepted match.
    for (let i = start; i <= end; i++) {
      curr[i] = Math.min(
        prev[i] + 1,
        curr[i - 1] + 1,
        prev[i - 1] + (str1.charCodeAt(i - 1) === str2.charCodeAt(j - 1) ? 0 : 1),
      );
      minimum = Math.min(minimum, curr[i]);
    }
    if (end < m) curr[end + 1] = Infinity;
    if (minimum > limit) return limit + 1;
    [prev, curr] = [curr, prev];
  }
  return Math.min(prev[m], limit + 1);
}

// ==================== TF-IDF ====================

/**
 * Calculate Term Frequency (TF) for a term in a document.
 *
 * TF = (Number of times term appears in document) / (Total terms in document)
 *
 * @param term - The search term
 * @param document - The document text
 * @returns Term frequency (0.0 to 1.0)
 */
export function calculateTF(term: string, document: string): number {
  const termLower = term.toLowerCase();
  const tokens = tokenize(document);

  if (tokens.length === 0) return 0;

  const termCount = tokens.filter(t => t === termLower).length;
  return termCount / tokens.length;
}

/**
 * Calculate Term Frequency (TF) from pre-tokenized documents.
 *
 * TF = (Number of times term appears in document) / (Total terms in document)
 *
 * **Optimized**: Avoids re-tokenizing the document text for each term.
 *
 * @param term - The search term (should already be lowercase if possible)
 * @param tokens - Pre-tokenized lowercase tokens for the document
 * @returns Term frequency (0.0 to 1.0)
 */
export function calculateTFFromTokens(term: string, tokens: string[]): number {
  const termLower = term.toLowerCase();

  if (tokens.length === 0) return 0;

  const termCount = tokens.filter(t => t === termLower).length;
  return termCount / tokens.length;
}

/**
 * Calculate Inverse Document Frequency (IDF) for a term across documents.
 *
 * IDF = log(Total documents / Documents containing term)
 *
 * Note: For bulk IDF calculation, prefer calculateIDFFromTokenSets which
 * avoids re-tokenizing documents for each term.
 *
 * @param term - The search term
 * @param documents - Array of document texts
 * @returns Inverse document frequency
 */
export function calculateIDF(term: string, documents: string[]): number {
  if (documents.length === 0) return 0;

  const termLower = term.toLowerCase();
  const docsWithTerm = documents.filter(doc =>
    tokenize(doc).includes(termLower)
  ).length;

  if (docsWithTerm === 0) return 0;

  return Math.log(documents.length / docsWithTerm);
}

/**
 * Calculate Inverse Document Frequency (IDF) from pre-tokenized documents.
 *
 * IDF = log(Total documents / Documents containing term)
 *
 * **Optimized**: Avoids re-tokenizing documents for each term. Pre-tokenize
 * documents once and convert to Sets for O(1) lookup per document.
 *
 * @param term - The search term (should already be lowercase)
 * @param tokenSets - Array of Sets, each containing unique tokens for a document.
 *   The array must have no holes. A hole throws a TypeError.
 * @returns Inverse document frequency
 *
 * @example
 * ```typescript
 * const docs = ["hello world", "hello there"];
 * const tokenSets = docs.map(d => new Set(tokenize(d)));
 * calculateIDFFromTokenSets("hello", tokenSets); // Low IDF (common term)
 * calculateIDFFromTokenSets("world", tokenSets); // Higher IDF (less common)
 * ```
 */
export function calculateIDFFromTokenSets(term: string, tokenSets: Set<string>[]): number {
  if (tokenSets.length === 0) return 0;

  const termLower = term.toLowerCase();
  let docsWithTerm = 0;

  for (const tokenSet of tokenSets) {
    if (tokenSet.has(termLower)) {
      docsWithTerm++;
    }
  }

  if (docsWithTerm === 0) return 0;

  return Math.log(tokenSets.length / docsWithTerm);
}

/**
 * Calculate TF-IDF score for a term in a document.
 *
 * TF-IDF = TF * IDF
 *
 * Higher scores indicate more important/relevant terms.
 * The IDF part is calculateIDF, so a hole in documents counts in the total
 * and never holds the term.
 *
 * @param term - The search term
 * @param document - The document text
 * @param documents - Array of all documents
 * @returns TF-IDF score
 */
export function calculateTFIDF(
  term: string,
  document: string,
  documents: string[]
): number {
  const tf = calculateTF(term, document);
  // One term tokenizes each document once in calculateIDF too. Token sets cost
  // more here and throw on a hole.
  const idf = calculateIDF(term, documents);
  return tf * idf;
}

/**
 * Tokenize text into lowercase words.
 *
 * Splits on whitespace and removes punctuation.
 *
 * @param text - Text to tokenize
 * @returns Array of lowercase tokens
 */
export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(token => token.length > 0);
}

/**
 * Scales scores to the range zero to one with min-max normalization.
 * Returns an empty map for empty input.
 * Returns zero for uniform zero scores and one for other uniform scores.
 *
 * @param scores - Map of names to raw numeric scores
 * @returns Map of names to normalized values
 */
export function minMaxNormalize(scores: ReadonlyMap<string, number>): Map<string, number> {
  const normalized = new Map<string, number>();
  if (scores.size === 0) return normalized;

  let min = Infinity;
  let max = -Infinity;
  for (const score of scores.values()) {
    if (score < min) min = score;
    if (score > max) max = score;
  }

  // Handle edge case where all scores are the same
  if (max === min) {
    for (const name of scores.keys()) normalized.set(name, max === 0 ? 0 : 1);
    return normalized;
  }

  const range = max - min;
  for (const [name, score] of scores) normalized.set(name, (score - min) / range);
  return normalized;
}
