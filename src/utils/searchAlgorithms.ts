/**
 * Search Algorithms
 *
 * Algorithms for search operations: Levenshtein distance for fuzzy matching
 * and TF-IDF for relevance scoring.
 *
 * @module utils/searchAlgorithms
 */

import { distanceBinary } from './distanceBinary.js';

interface DistanceKernel {
  myers(a: string, b: string, start: number, m: number, n: number): number;
  bandedFrom(
    a: string,
    b: string,
    start: number,
    m: number,
    n: number,
    limit: number,
    startJ: number,
    jsRow: Int32Array,
    copyLo: number,
    copyHi: number,
  ): number;
}

const WASM_INPUT_OFFSET = 525312;
const WASM_INPUT_CAPACITY = 32768;
const WASM_DPROW_OFFSET = 623616;
const WASM_DPROW_CAPACITY = 7936;
const DP_INF = 0x3fffffff;

let kernel: DistanceKernel | null | undefined;
let reusableDpRow = new Int32Array(256);

function decodeDistanceBase64(b64: string): Uint8Array {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(b64, 'base64');
  }
  const atobFn = (globalThis as typeof globalThis & { atob?: (s: string) => string }).atob;
  if (!atobFn) {
    throw new Error('Base64 decoding unavailable');
  }
  const binary = atobFn(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function initializeKernel(): DistanceKernel | null {
  // Node exposes WebAssembly even when the TS project excludes the DOM library.
  const wasm = (globalThis as typeof globalThis & {
    WebAssembly?: {
      Module: new (bytes: Uint8Array) => object;
      Instance: new (module: object) => {
        exports: {
          memory: { buffer: ArrayBuffer };
          distance: (m: number, n: number) => number;
          bandedFrom: (m: number, n: number, limit: number, startJ: number) => number;
        };
      };
    };
  }).WebAssembly;
  if (!wasm) return null;
  try {
    const module = new wasm.Module(decodeDistanceBase64(distanceBinary));
    const { memory, distance, bandedFrom } = new wasm.Instance(module).exports;
    // Fixed scratch buffers shared by synchronous calls. See tools/assembly/distance.ts.
    const units = new Uint16Array(memory.buffer, WASM_INPUT_OFFSET, WASM_INPUT_CAPACITY);
    const dpRow = new Int32Array(memory.buffer, WASM_DPROW_OFFSET, WASM_DPROW_CAPACITY);
    return {
      myers(a, b, start, m, n) {
        for (let i = 0; i < m; i++) units[i] = a.charCodeAt(start + i);
        for (let j = 0; j < n; j++) units[m + j] = b.charCodeAt(start + j);
        return distance(m, n);
      },
      bandedFrom(a, b, start, m, n, limit, startJ, jsRow, copyLo, copyHi) {
        for (let i = 0; i < m; i++) units[i] = a.charCodeAt(start + i);
        for (let j = 0; j < n; j++) units[m + j] = b.charCodeAt(start + j);
        for (let i = copyLo; i <= copyHi; i++) dpRow[i] = jsRow[i];
        return bandedFrom(m, n, limit, startJ);
      },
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
 * **Algorithm**: Strips common prefix and suffix in O(k), fast-paths
 * `maxDistance <= 1`, dispatches wide-band strings (`m >= 16`) to a
 * single-/multi-word 64-bit Myers bit-vector WebAssembly kernel, and uses
 * a tight Ukkonen banded single-row `Int32Array` DP (with WASM handoff for
 * long surviving near-matches) for narrow cutoffs or fallback environments.
 *
 * @param str1 - First string to compare
 * @param str2 - Second string to compare
 * @param maxDistance - Optional cutoff. Distances above it return maxDistance + 1.
 *   Restricts work to O(n * min(m, maxDistance + 1)) cells.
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
  const rawM = str1.length;
  const rawN = str2.length;
  const diff = rawN - rawM;
  if (diff > limit) return limit + 1;
  if (rawM === 0) return rawN;
  if (limit === 0) return 1;

  // Strip common prefix and suffix in O(k) without allocating substrings.
  let start = 0;
  while (start < rawM && str1.charCodeAt(start) === str2.charCodeAt(start)) start++;
  if (start === rawM) return diff;

  let mEnd = rawM;
  let nEnd = rawN;
  while (mEnd > start && str1.charCodeAt(mEnd - 1) === str2.charCodeAt(nEnd - 1)) {
    mEnd--;
    nEnd--;
  }

  const m = mEnd - start;
  const n = nEnd - start;
  if (m === 0) return n;
  // After maximal prefix/suffix trim, both endpoints differ, so distance === 1 iff n === 1.
  if (limit === 1) return n === 1 ? 1 : 2;

  const effLimit = limit >= n ? n : limit;
  const blocks = (m + 63) >> 6;
  const myersMinLimit = blocks === 1 ? 8 : blocks * 3;

  // Wide-band / unbounded path: 64-bit single-/multi-word Myers bit-vector in WASM.
  if (m >= 16 && m + n <= WASM_INPUT_CAPACITY && effLimit >= myersMinLimit) {
    if (kernel === undefined) kernel = initializeKernel();
    if (kernel) {
      const d = kernel.myers(str1, str2, start, m, n);
      return d > effLimit ? effLimit + 1 : d;
    }
  }

  // Tight Ukkonen banded DP in a single reusable Int32Array row.
  // Band width is diff + 2 * halfSlack + 1 <= effLimit + 1 (half of 2 * limit + 1).
  const halfSlack = (effLimit - diff) >> 1;
  if (reusableDpRow.length <= m + 1) {
    let cap = reusableDpRow.length;
    while (cap <= m + 1) cap *= 2;
    reusableDpRow = new Int32Array(cap);
  }
  const row = reusableDpRow;
  const initHi = m < halfSlack ? m : halfSlack;
  for (let i = 0; i <= initHi; i++) row[i] = i;

  // For long tight-band strings, run a short JS probe (effLimit + 2 rows) so
  // non-matches exit in O(limit^2) without paying the WASM copy cost; surviving
  // near-matches hand off the remaining rows to WASM bandedFrom.
  const canWasmBanded =
    m >= 64 &&
    m < WASM_DPROW_CAPACITY &&
    m + n <= WASM_INPUT_CAPACITY &&
    n >= 96;
  const probeLimit = canWasmBanded ? Math.min(n, effLimit + 2) : n;

  for (let j = 1; j <= n; j++) {
    const chB = str2.charCodeAt(start + j - 1);
    let bandLo = j - diff - halfSlack;
    let bandHi = j + halfSlack;
    if (bandHi <= m) {
      row[bandHi] = DP_INF;
    } else {
      bandHi = m;
    }

    let diag: number;
    let left: number;
    if (bandLo <= 1) {
      bandLo = 1;
      diag = j - 1;
      left = j;
    } else {
      diag = row[bandLo - 1];
      left = DP_INF;
    }

    let rowMin = left;
    for (let i = bandLo; i <= bandHi; i++) {
      const above = row[i];
      const sub = diag + (str1.charCodeAt(start + i - 1) === chB ? 0 : 1);
      let best = above < left ? above + 1 : left + 1;
      if (sub < best) best = sub;
      row[i] = best;
      diag = above;
      left = best;
      if (best < rowMin) rowMin = best;
    }
    if (rowMin > effLimit) return effLimit + 1;

    if (canWasmBanded && j === probeLimit && n - j >= 48 && (n - j) * (effLimit + 1) >= 256) {
      if (kernel === undefined) kernel = initializeKernel();
      if (kernel) {
        return kernel.bandedFrom(str1, str2, start, m, n, effLimit, j, row, bandLo, bandHi);
      }
    }
  }

  const ans = row[m];
  return ans > effLimit ? effLimit + 1 : ans;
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
