/**
 * N-gram Index
 *
 * Deterministic n-gram index for fast candidate pre-filtering
 * before expensive Levenshtein distance computation. Uses Jaccard similarity
 * over n-gram sets to score document relevance.
 *
 * All state is in-memory only; it is rebuilt from entities on startup.
 *
 * @module search/NGramIndex
 */

/**
 * Statistics for the NGramIndex.
 */
export interface NGramIndexStats {
  /** Number of documents currently indexed */
  totalDocuments: number;
  /** Total number of unique n-grams stored across all documents */
  totalNgrams: number;
  /** Average number of n-grams per document */
  averageNgramsPerDoc: number;
}

/** Initial capacity for dense integer document-slot typed arrays. */
const INITIAL_SLOT_CAPACITY = 256;

interface NormalisedText {
  text: string;
  /** True only when every UTF-16 code unit in `text` is `< 256` (implies no surrogates). */
  isLatin1: boolean;
  /** True when `text` contains at least one UTF-16 surrogate code unit (`0xD800..0xDFFF`). */
  hasSurrogate: boolean;
}

/**
 * Normalise input text (trim, lowercase, collapse whitespace runs to single space)
 * while classifying Latin-1 and surrogate presence in a single scan.
 */
function normaliseText(raw: string): NormalisedText {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { text: '', isLatin1: true, hasSurrogate: false };
  }

  const lower = trimmed.toLowerCase();
  const len = lower.length;
  let isLatin1 = true;
  let hasSurrogate = false;
  let needsWsCollapse = false;
  let prevSpace = false;

  for (let i = 0; i < len; i++) {
    const c = lower.charCodeAt(i);
    if (c === 0x20) {
      if (prevSpace) needsWsCollapse = true;
      prevSpace = true;
      continue;
    }
    prevSpace = false;
    if (c < 0x20) {
      if (c >= 0x09 && c <= 0x0d) needsWsCollapse = true;
    } else if (c >= 0xa0) {
      if (c >= 0x100) {
        isLatin1 = false;
        if (c >= 0xd800 && c <= 0xdfff) {
          hasSurrogate = true;
        } else if (
          c === 0x1680 ||
          c === 0xfeff ||
          (c >= 0x2000 && c <= 0x200a) ||
          c === 0x2028 ||
          c === 0x2029 ||
          c === 0x202f ||
          c === 0x205f ||
          c === 0x3000
        ) {
          needsWsCollapse = true;
        }
      } else if (c === 0xa0) {
        needsWsCollapse = true;
      }
    }
  }

  const text = needsWsCollapse ? lower.replace(/\s+/g, ' ') : lower;
  return { text, isLatin1, hasSurrogate };
}

/**
 * Compute UTF-16 code-unit start offsets for each Unicode code point in `text`,
 * terminated by `text.length`. Mirrors `Array.from(text)` code-point boundaries.
 */
function codePointOffsets(text: string): number[] {
  const len = text.length;
  const offsets: number[] = [];
  for (let i = 0; i < len; ) {
    offsets.push(i);
    const c = text.charCodeAt(i);
    if (c >= 0xd800 && c <= 0xdbff && i + 1 < len) {
      const next = text.charCodeAt(i + 1);
      if (next >= 0xdc00 && next <= 0xdfff) {
        i += 2;
        continue;
      }
    }
    i += 1;
  }
  offsets.push(len);
  return offsets;
}

/**
 * Pack a Latin-1 n-gram of length 1..3 into a bijective positive SMI key.
 * Returns -1 when the slice is longer than 3 code units or contains any code unit >= 256.
 */
function packLatin1Slice(text: string, start: number, end: number): number {
  const len = end - start;
  if (len === 3) {
    const c0 = text.charCodeAt(start);
    const c1 = text.charCodeAt(start + 1);
    const c2 = text.charCodeAt(start + 2);
    if ((c0 | c1 | c2) < 0x100) {
      return 0x03000000 | (c0 << 16) | (c1 << 8) | c2;
    }
    return -1;
  }
  if (len === 2) {
    const c0 = text.charCodeAt(start);
    const c1 = text.charCodeAt(start + 1);
    if ((c0 | c1) < 0x100) {
      return 0x02000000 | (c0 << 8) | c1;
    }
    return -1;
  }
  if (len === 1) {
    const c0 = text.charCodeAt(start);
    if (c0 < 0x100) {
      return 0x01000000 | c0;
    }
  }
  return -1;
}

/**
 * Remove `slot` from a packed SMI posting list in-place (swap-pop), dropping
 * the posting key when empty.
 */
function removeSlotFromPosting<K>(postings: Map<K, number[]>, key: K, slot: number): void {
  const list = postings.get(key);
  if (!list) return;
  const idx = list.indexOf(slot);
  if (idx === -1) return;
  const last = list.length - 1;
  if (idx !== last) {
    list[idx] = list[last];
  }
  list.pop();
  if (list.length === 0) {
    postings.delete(key);
  }
}

/**
 * In-memory n-gram index for approximate string matching.
 *
 * Implements a trigram (default) index that maps n-grams to dense integer
 * document-slot posting lists. Given a query string it computes the Jaccard
 * similarity between the query n-gram set and each candidate's n-gram set,
 * returning document IDs that meet or exceed the threshold.
 *
 * Performance characteristics:
 * - `addDocument`: O(|text|) per document with zero string n-gram allocations
 *   for Latin-1 text when `n <= 3`
 * - `query`: O(Q + C) with flat typed-array intersection accumulation
 * - `remove`: O(T) where T = unique n-grams in the removed document
 *
 * @example
 * ```typescript
 * const idx = new NGramIndex(3);
 * idx.addDocument('doc1', 'hello world');
 * idx.addDocument('doc2', 'hello earth');
 *
 * const hits = idx.query('hello world', 0.3); // ['doc1', 'doc2']
 * ```
 */
export class NGramIndex {
  /** Size of each n-gram window (default: 3 for trigrams). */
  private readonly n: number;

  /**
   * Inverted index for packed Latin-1 n-grams (used when `n <= 3` and every
   * code unit of the n-gram is `< 256`). Disjoint from `postingsStr`.
   */
  private postingsNum: Map<number, number[]> = new Map();

  /**
   * Inverted index for string n-grams (used when `n > 3` or an n-gram
   * contains non-Latin-1 code units). Disjoint from `postingsNum`.
   */
  private postingsStr: Map<string, number[]> = new Map();

  /** External document ID → dense integer slot. */
  private idToSlot: Map<string, number> = new Map();

  /** Dense integer slot → external document ID (undefined when slot is free). */
  private slotToId: Array<string | undefined> = [];

  /** Recycled slots from removed documents. */
  private freeSlots: number[] = [];

  /** Forward index of packed numeric n-gram keys per document slot. */
  private docNumNgrams: Array<number[] | undefined> = [];

  /** Forward index of string n-gram keys per document slot. */
  private docStrNgrams: Array<string[] | undefined> = [];

  /** Unique n-gram count per document slot for O(1) Jaccard union calculation. */
  private docNgramCounts: Int32Array = new Int32Array(INITIAL_SLOT_CAPACITY);

  /** Reusable zeroed intersection accumulator for `query()`. */
  private scratchCounts: Int32Array = new Int32Array(INITIAL_SLOT_CAPACITY);

  /** Reusable score buffer for `query()`. */
  private scratchScores: Float64Array = new Float64Array(INITIAL_SLOT_CAPACITY);

  /** Reusable deduplication sets for `addDocument()` and `query()`. */
  private readonly scratchSeenNum: Set<number> = new Set();
  private readonly scratchSeenStr: Set<string> = new Set();

  /** Active document count for O(1) `stats()`. */
  private activeDocCount = 0;

  /** Sum of unique n-gram counts across all active documents for O(1) `stats()`. */
  private totalDocNgrams = 0;

  /** Next fresh integer slot when `freeSlots` is empty. */
  private nextSlot = 0;

  /**
   * Create a new NGramIndex.
   *
   * @param n - Size of each n-gram window (default: 3 for trigrams).
   *            Must be a positive integer. Documents shorter than `n`
   *            characters are still indexed using a single n-gram equal
   *            to the padded/raw text.
   */
  constructor(n: number = 3) {
    if (!Number.isInteger(n) || n < 1) {
      throw new RangeError(`n must be a positive integer, got ${n}`);
    }
    this.n = n;
  }

  // ==================== Public API ====================

  /**
   * Add a document to the index.
   *
   * Tokenises `text` into n-grams and stores the mappings. If a document
   * with the same `id` already exists it is replaced (remove + re-add).
   *
   * @param id   - Unique document identifier (e.g. entity name).
   * @param text - Raw text to index. Will be lowercased internally.
   */
  addDocument(id: string, text: string): void {
    let slot = this.idToSlot.get(id);
    if (slot !== undefined) {
      this.removeFromInvertedIndex(slot);
      this.totalDocNgrams -= this.docNgramCounts[slot];
    } else {
      slot = this.allocateSlot();
      this.idToSlot.set(id, slot);
      this.slotToId[slot] = id;
      this.activeDocCount++;
    }

    const norm = normaliseText(text);
    const { text: normalised } = norm;
    if (normalised.length === 0) {
      this.docNumNgrams[slot] = undefined;
      this.docStrNgrams[slot] = undefined;
      this.docNgramCounts[slot] = 0;
      return;
    }

    const n = this.n;
    const postingsNum = this.postingsNum;
    const postingsStr = this.postingsStr;
    let numKeys: number[] | undefined;
    let strKeys: string[] | undefined;

    // `slot` is absent from every posting list at this point (either fresh or
    // just removed), and only `slot` is appended during this call. Checking
    // `list[list.length - 1] !== slot` therefore deduplicates n-grams per doc
    // in a single Map lookup with zero Set overhead.
    if (n <= 3 && norm.isLatin1) {
      numKeys = [];
      const len = normalised.length;
      if (len < n) {
        const key = packLatin1Slice(normalised, 0, len);
        numKeys.push(key);
        const list = postingsNum.get(key);
        if (list === undefined) postingsNum.set(key, [slot]);
        else list.push(slot);
      } else if (n === 3) {
        let rolling = (normalised.charCodeAt(0) << 8) | normalised.charCodeAt(1);
        for (let i = 2; i < len; i++) {
          rolling = ((rolling & 0xffff) << 8) | normalised.charCodeAt(i);
          const key = 0x03000000 | rolling;
          const list = postingsNum.get(key);
          if (list === undefined) {
            postingsNum.set(key, [slot]);
            numKeys.push(key);
          } else if (list[list.length - 1] !== slot) {
            list.push(slot);
            numKeys.push(key);
          }
        }
      } else if (n === 2) {
        let prev = normalised.charCodeAt(0);
        for (let i = 1; i < len; i++) {
          const cur = normalised.charCodeAt(i);
          const key = 0x02000000 | (prev << 8) | cur;
          prev = cur;
          const list = postingsNum.get(key);
          if (list === undefined) {
            postingsNum.set(key, [slot]);
            numKeys.push(key);
          } else if (list[list.length - 1] !== slot) {
            list.push(slot);
            numKeys.push(key);
          }
        }
      } else {
        // n === 1
        for (let i = 0; i < len; i++) {
          const key = 0x01000000 | normalised.charCodeAt(i);
          const list = postingsNum.get(key);
          if (list === undefined) {
            postingsNum.set(key, [slot]);
            numKeys.push(key);
          } else if (list[list.length - 1] !== slot) {
            list.push(slot);
            numKeys.push(key);
          }
        }
      }
    } else {
      const recordSlice = (start: number, end: number): void => {
        if (n <= 3) {
          const key = packLatin1Slice(normalised, start, end);
          if (key !== -1) {
            const list = postingsNum.get(key);
            if (list === undefined) {
              postingsNum.set(key, [slot!]);
              if (!numKeys) numKeys = [];
              numKeys.push(key);
            } else if (list[list.length - 1] !== slot) {
              list.push(slot!);
              if (!numKeys) numKeys = [];
              numKeys.push(key);
            }
            return;
          }
        }
        const ng = normalised.slice(start, end);
        const list = postingsStr.get(ng);
        if (list === undefined) {
          postingsStr.set(ng, [slot!]);
          if (!strKeys) strKeys = [];
          strKeys.push(ng);
        } else if (list[list.length - 1] !== slot) {
          list.push(slot!);
          if (!strKeys) strKeys = [];
          strKeys.push(ng);
        }
      };

      if (!norm.hasSurrogate) {
        const len = normalised.length;
        if (len < n) {
          recordSlice(0, len);
        } else {
          for (let i = 0; i <= len - n; i++) {
            recordSlice(i, i + n);
          }
        }
      } else {
        const offsets = codePointOffsets(normalised);
        const cpLen = offsets.length - 1;
        if (cpLen < n) {
          recordSlice(0, normalised.length);
        } else {
          for (let i = 0; i <= cpLen - n; i++) {
            recordSlice(offsets[i], offsets[i + n]);
          }
        }
      }
    }

    const count = (numKeys?.length ?? 0) + (strKeys?.length ?? 0);
    this.docNumNgrams[slot] = numKeys;
    this.docStrNgrams[slot] = strKeys;
    this.docNgramCounts[slot] = count;
    this.totalDocNgrams += count;
  }

  /**
   * Query the index for documents similar to `text`.
   *
   * Computes Jaccard similarity between the query n-gram set and each
   * candidate document's n-gram set. Only candidates that share at least
   * one n-gram with the query are considered (others have Jaccard = 0).
   *
   * @param text      - Query string. Will be lowercased internally.
   * @param threshold - Minimum Jaccard similarity to include in results
   *                    (0.0–1.0, default: 0.2).
   * @returns Sorted array of document IDs with Jaccard similarity ≥ threshold,
   *          ordered by similarity descending.
   */
  query(text: string, threshold: number = 0.2): string[] {
    if (this.activeDocCount === 0) {
      return [];
    }

    const norm = normaliseText(text);
    const { text: normalised } = norm;
    if (normalised.length === 0) {
      return [];
    }

    const n = this.n;
    const seenNum = this.scratchSeenNum;
    const seenStr = this.scratchSeenStr;
    const counts = this.scratchCounts;
    const touched: number[] = [];
    let querySize = 0;

    const accumulateList = (list: number[] | undefined): void => {
      if (!list) return;
      for (let j = 0; j < list.length; j++) {
        const slot = list[j];
        const prev = counts[slot];
        if (prev === 0) {
          touched.push(slot);
        }
        counts[slot] = prev + 1;
      }
    };

    try {
      if (n <= 3 && norm.isLatin1) {
        const len = normalised.length;
        if (len < n) {
          const key = packLatin1Slice(normalised, 0, len);
          querySize = 1;
          accumulateList(this.postingsNum.get(key));
        } else if (n === 3) {
          let rolling = (normalised.charCodeAt(0) << 8) | normalised.charCodeAt(1);
          for (let i = 2; i < len; i++) {
            rolling = ((rolling & 0xffff) << 8) | normalised.charCodeAt(i);
            const key = 0x03000000 | rolling;
            if (seenNum.has(key)) continue;
            seenNum.add(key);
            querySize++;
            accumulateList(this.postingsNum.get(key));
          }
        } else if (n === 2) {
          let prev = normalised.charCodeAt(0);
          for (let i = 1; i < len; i++) {
            const cur = normalised.charCodeAt(i);
            const key = 0x02000000 | (prev << 8) | cur;
            prev = cur;
            if (seenNum.has(key)) continue;
            seenNum.add(key);
            querySize++;
            accumulateList(this.postingsNum.get(key));
          }
        } else {
          for (let i = 0; i < len; i++) {
            const key = 0x01000000 | normalised.charCodeAt(i);
            if (seenNum.has(key)) continue;
            seenNum.add(key);
            querySize++;
            accumulateList(this.postingsNum.get(key));
          }
        }
      } else {
        const visitSlice = (start: number, end: number): void => {
          if (n <= 3) {
            const key = packLatin1Slice(normalised, start, end);
            if (key !== -1) {
              if (seenNum.has(key)) return;
              seenNum.add(key);
              querySize++;
              accumulateList(this.postingsNum.get(key));
              return;
            }
          }
          const ng = normalised.slice(start, end);
          if (seenStr.has(ng)) return;
          seenStr.add(ng);
          querySize++;
          accumulateList(this.postingsStr.get(ng));
        };

        if (!norm.hasSurrogate) {
          const len = normalised.length;
          if (len < n) {
            visitSlice(0, len);
          } else {
            for (let i = 0; i <= len - n; i++) {
              visitSlice(i, i + n);
            }
          }
        } else {
          const offsets = codePointOffsets(normalised);
          const cpLen = offsets.length - 1;
          if (cpLen < n) {
            visitSlice(0, normalised.length);
          } else {
            for (let i = 0; i <= cpLen - n; i++) {
              visitSlice(offsets[i], offsets[i + n]);
            }
          }
        }
      }
    } finally {
      seenNum.clear();
      seenStr.clear();
    }

    if (touched.length === 0) {
      return [];
    }

    // Score each touched candidate and clear its scratch counter in one pass.
    const docCounts = this.docNgramCounts;
    const scores = this.scratchScores;
    const scoredSlots: number[] = [];

    for (let i = 0; i < touched.length; i++) {
      const slot = touched[i];
      const intersection = counts[slot];
      counts[slot] = 0;

      const unionSize = querySize + docCounts[slot] - intersection;
      const jaccard = unionSize === 0 ? 0 : intersection / unionSize;

      if (jaccard >= threshold) {
        scores[slot] = jaccard;
        scoredSlots.push(slot);
      }
    }

    if (scoredSlots.length === 0) {
      return [];
    }

    scoredSlots.sort((a, b) => scores[b] - scores[a]);

    const result = new Array<string>(scoredSlots.length);
    for (let i = 0; i < scoredSlots.length; i++) {
      result[i] = this.slotToId[scoredSlots[i]]!;
    }
    return result;
  }

  /**
   * Remove a document from the index.
   *
   * No-op if the document does not exist.
   *
   * @param id - Document identifier to remove.
   */
  remove(id: string): void {
    const slot = this.idToSlot.get(id);
    if (slot === undefined) return;

    this.removeFromInvertedIndex(slot);
    this.totalDocNgrams -= this.docNgramCounts[slot];
    this.docNgramCounts[slot] = 0;
    this.docNumNgrams[slot] = undefined;
    this.docStrNgrams[slot] = undefined;
    this.slotToId[slot] = undefined;
    this.idToSlot.delete(id);
    this.freeSlots.push(slot);
    this.activeDocCount--;
  }

  /**
   * Clear all documents from the index.
   */
  clear(): void {
    this.postingsNum.clear();
    this.postingsStr.clear();
    this.idToSlot.clear();
    this.slotToId.length = 0;
    this.freeSlots.length = 0;
    this.docNumNgrams.length = 0;
    this.docStrNgrams.length = 0;
    this.docNgramCounts = new Int32Array(INITIAL_SLOT_CAPACITY);
    this.scratchCounts = new Int32Array(INITIAL_SLOT_CAPACITY);
    this.scratchScores = new Float64Array(INITIAL_SLOT_CAPACITY);
    this.activeDocCount = 0;
    this.totalDocNgrams = 0;
    this.nextSlot = 0;
  }

  /**
   * Return statistics about the current state of the index.
   */
  stats(): NGramIndexStats {
    const totalDocuments = this.activeDocCount;
    const totalNgrams = this.postingsNum.size + this.postingsStr.size;
    const averageNgramsPerDoc = totalDocuments === 0 ? 0 : this.totalDocNgrams / totalDocuments;

    return { totalDocuments, totalNgrams, averageNgramsPerDoc };
  }

  // ==================== Internal helpers ====================

  /**
   * Generate all n-grams for `text` using a sliding window.
   *
   * The text is lowercased and leading/trailing whitespace is trimmed before
   * tokenisation. For strings shorter than `n` characters the entire
   * (trimmed, lowercased) string is returned as a single n-gram so that
   * short strings are still indexable.
   *
   * The implementation is Unicode-aware: BMP strings slice directly without
   * allocating a character array, while strings containing surrogate pairs
   * slice along Unicode code-point boundaries so emoji and astral characters
   * are handled accurately.
   *
   * @param text - Raw input string.
   * @returns Array of n-gram strings (may contain duplicates for repeated substrings).
   */
  generateNgrams(text: string): string[] {
    const norm = normaliseText(text);
    const { text: normalised } = norm;
    if (normalised.length === 0) {
      return [];
    }

    const n = this.n;
    if (!norm.hasSurrogate) {
      const len = normalised.length;
      if (len < n) {
        return [normalised];
      }
      const count = len - n + 1;
      const ngrams = new Array<string>(count);
      for (let i = 0; i < count; i++) {
        ngrams[i] = normalised.slice(i, i + n);
      }
      return ngrams;
    }

    const offsets = codePointOffsets(normalised);
    const cpLen = offsets.length - 1;
    if (cpLen < n) {
      return [normalised];
    }
    const count = cpLen - n + 1;
    const ngrams = new Array<string>(count);
    for (let i = 0; i < count; i++) {
      ngrams[i] = normalised.slice(offsets[i], offsets[i + n]);
    }
    return ngrams;
  }

  /** Allocate a dense integer document slot, growing typed arrays if needed. */
  private allocateSlot(): number {
    if (this.freeSlots.length > 0) {
      return this.freeSlots.pop()!;
    }
    const slot = this.nextSlot++;
    if (slot >= this.docNgramCounts.length) {
      let nextCap = this.docNgramCounts.length;
      while (nextCap <= slot) nextCap <<= 1;
      const nextDocCounts = new Int32Array(nextCap);
      nextDocCounts.set(this.docNgramCounts);
      this.docNgramCounts = nextDocCounts;
      this.scratchCounts = new Int32Array(nextCap);
      this.scratchScores = new Float64Array(nextCap);
    }
    return slot;
  }

  /**
   * Remove a document slot from both inverted indexes (leaves forward metadata
   * to the caller so replacement and deletion can share this path).
   */
  private removeFromInvertedIndex(slot: number): void {
    const numKeys = this.docNumNgrams[slot];
    if (numKeys) {
      for (let i = 0; i < numKeys.length; i++) {
        removeSlotFromPosting(this.postingsNum, numKeys[i], slot);
      }
    }
    const strKeys = this.docStrNgrams[slot];
    if (strKeys) {
      for (let i = 0; i < strKeys.length; i++) {
        removeSlotFromPosting(this.postingsStr, strKeys[i], slot);
      }
    }
  }
}
