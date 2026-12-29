/**
 * Text Similarity Utilities
 *
 * Standalone text similarity computation using TF-IDF cosine similarity.
 * Extracted from SummarizationService for reuse across the codebase.
 *
 * @module utils/textSimilarity
 */

/**
 * Tokenize text into lowercase alphanumeric words, STRIPPING punctuation
 * in place (e.g. 'foo-bar' -> 'foobar'). Distinct from
 * `utils/searchAlgorithms.tokenize`, which substitutes punctuation with
 * spaces ('foo-bar' -> ['foo', 'bar']) and keeps the `tokenize` name.
 *
 * @param text - Input text to tokenize
 * @returns Array of lowercase tokens
 */
export function tokenizeStripped(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter((t) => t.length > 0);
}

/**
 * Tokenize text into a set of lowercase alphanumeric words, optionally filtering by minimum length.
 *
 * @param text - Input text to tokenize
 * @param minLength - Minimum length of tokens to include (default: 1)
 * @returns Set of lowercase tokens
 */
export function tokenizeToSet(text: string, minLength: number = 1): Set<string> {
  return new Set(tokenizeStripped(text).filter((t) => t.length >= minLength));
}

/**
 * Tokenize text into a set of lowercase Unicode words. Letters (`\p{L}`) and
 * digits (`\p{N}`) are kept; every other character (punctuation, symbols) is
 * replaced by a space, so 'naïve, café-30' yields {'naïve', 'café', '30'}.
 *
 * @param text - Input text to tokenize
 * @returns Set of lowercase Unicode tokens (empty for empty or whitespace-only input)
 */
export function tokenizeUnicodeToSet(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .split(/\s+/)
      .filter((t) => t.length > 0),
  );
}

/**
 * Common English stopwords (conservative list). Retains short but meaningful
 * tokens such as "PR", "AI" and "go", and drops function words such as "is"
 * and "the".
 */
export const ENGLISH_STOPWORDS_SMALL: ReadonlySet<string> = new Set([
  'a', 'an', 'the', 'is', 'be', 'are', 'was', 'were', 'to', 'of', 'in', 'on',
  'at', 'by', 'for', 'with', 'and', 'or', 'but', 'if', 'as', 'it', 'its',
  'this', 'that', 'these', 'those',
]);

/**
 * Lowercase the text, split on runs of non-ASCII-alphanumeric characters,
 * and return the set of tokens that are at least `minLength` characters
 * long and not in `stopwords`.
 *
 * The text is lowercased here, so passing already-normalised (lowercase)
 * text is idempotent; callers that previously tokenised raw text without
 * lowercasing get a different result for mixed-case input.
 *
 * @param text - Input text (lowercased internally)
 * @param stopwords - Tokens to exclude
 * @param minLength - Minimum token length to keep
 * @returns Set of lowercase ASCII-alphanumeric tokens
 */
export function tokenSetWithoutStopwords(
  text: string,
  stopwords: ReadonlySet<string>,
  minLength: number,
): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((t) => t.length >= minLength && !stopwords.has(t)),
  );
}

/**
 * Tokenize text into lowercase alphanumeric words, splitting on all non-alphanumeric characters.
 *
 * @param s - Input text to tokenize
 * @returns Array of lowercase tokens
 */
export function tokenizeAlphanumeric(s: string): string[] {
  return s.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length > 0);
}

/**
 * Build a term frequency vector from tokens.
 *
 * @param tokens - Array of tokens
 * @param vocab - Vocabulary set to build the vector against
 * @returns Array of term frequencies aligned with vocab ordering
 */
export function buildTFVector(tokens: string[], vocab: Set<string>): number[] {
  const freq = new Map<string, number>();
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    freq.set(t, (freq.get(t) ?? 0) + 1);
  }
  const vec = new Array<number>(vocab.size);
  let idx = 0;
  for (const t of vocab) {
    vec[idx++] = freq.get(t) ?? 0;
  }
  return vec;
}

/**
 * Sums the dot product and the squared norms of two numeric arrays.
 * Iterates over the first n elements, or over a.length when n is absent.
 *
 * @param a - First array-like numeric input
 * @param b - Second array-like numeric input
 * @param n - Optional number of elements to sum
 * @returns The dot product and the squared norm of each input
 */
export function cosineParts(
  a: ArrayLike<number>,
  b: ArrayLike<number>,
  n?: number,
): { dot: number; normA: number; normB: number } {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < (n ?? a.length); i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return { dot, normA, normB };
}

/**
 * Calculate cosine similarity between two numeric vectors.
 *
 * Canonical implementation shared by the text-similarity utilities and the
 * vector stores (`src/search/VectorStore.ts` re-exports this same binding).
 * Throws when the vectors have different lengths.
 *
 * @param vec1 - First vector
 * @param vec2 - Second vector
 * @returns Cosine similarity score (-1 to 1; 0-1 for non-negative vectors)
 * @throws Error when vector dimensions differ
 */
export function cosineSimilarity(vec1: number[], vec2: number[]): number {
  if (vec1.length !== vec2.length) {
    throw new Error(`Vector dimensions mismatch: ${vec1.length} vs ${vec2.length}`);
  }

  const { dot, normA: norm1, normB: norm2 } = cosineParts(vec1, vec2);

  if (norm1 === 0 || norm2 === 0) return 0;

  // Clamp to [-1, 1] to handle floating point errors
  const similarity = dot / (Math.sqrt(norm1) * Math.sqrt(norm2));
  return Math.max(-1, Math.min(1, similarity));
}

/**
 * Calculate text similarity between two strings using TF-IDF cosine similarity.
 *
 * @param text1 - First text
 * @param text2 - Second text
 * @returns Similarity score (0-1)
 */
export function calculateTextSimilarity(text1: string, text2: string): number {
  const tokens1 = tokenizeStripped(text1);
  const tokens2 = tokenizeStripped(text2);

  if (tokens1.length === 0 || tokens2.length === 0) {
    return 0;
  }

  // Sparse frequency maps avoid allocating a union vocabulary Set and two dense vectors.
  const freq1 = new Map<string, number>();
  for (let i = 0; i < tokens1.length; i++) {
    const t = tokens1[i];
    freq1.set(t, (freq1.get(t) ?? 0) + 1);
  }
  const freq2 = new Map<string, number>();
  for (let i = 0; i < tokens2.length; i++) {
    const t = tokens2[i];
    freq2.set(t, (freq2.get(t) ?? 0) + 1);
  }

  let norm1 = 0;
  for (const c of freq1.values()) norm1 += c * c;
  let norm2 = 0;
  for (const c of freq2.values()) norm2 += c * c;
  if (norm1 === 0 || norm2 === 0) return 0;

  let dot = 0;
  const [smaller, larger] = freq1.size <= freq2.size ? [freq1, freq2] : [freq2, freq1];
  for (const [term, count] of smaller) {
    const other = larger.get(term);
    if (other !== undefined) dot += count * other;
  }

  const similarity = dot / (Math.sqrt(norm1) * Math.sqrt(norm2));
  return Math.max(-1, Math.min(1, similarity));
}

/**
 * Calculate Jaccard similarity between two sets of strings.
 *
 * Jaccard similarity is defined as the size of the intersection divided by
 * the size of the union of the two sets.
 *
 * @param a - First set of strings
 * @param b - Second set of strings
 * @returns Jaccard similarity score (0-1)
 */
export function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  const [smaller, larger] = a.size <= b.size ? [a, b] : [b, a];
  let inter = 0;
  for (const t of smaller) {
    if (larger.has(t)) inter += 1;
  }
  return inter / (a.size + b.size - inter);
}
