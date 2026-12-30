/**
 * Optimized Inverted Index
 *
 * Memory-efficient inverted index using integer IDs and Uint32Array
 * for fast multi-term intersection queries.
 *
 * Phase 12 Sprint 3: Search Algorithm Optimization
 * Track B Optimization: Sorted binary-search temp lists, dense ID->entity lookup,
 * galloping + two-pointer intersection over reusable ping-pong buffers,
 * generation-stamped union, and optional resident WebAssembly linear-memory
 * posting slabs above crossover with transparent JS fallback.
 *
 * @module search/OptimizedInvertedIndex
 */

import type { IIndexHealth, IndexHealthSnapshot } from '../utils/IIndexHealth.js';
import {
  intersectSortedJsInto,
  isPostingWasmEnabled,
  PostingWasmSlab,
  type PostingRange,
} from '../utils/wasm/postingOpsKernel.js';

/**
 * Statistics about memory usage.
 */
export interface IndexMemoryUsage {
  /** Total bytes used by posting lists */
  postingListBytes: number;
  /** Total bytes used by ID map */
  idMapBytes: number;
  /** Total bytes used by term index */
  termIndexBytes: number;
  /** Total estimated memory usage in bytes */
  totalBytes: number;
  /** Number of unique terms */
  termCount: number;
  /** Number of documents indexed */
  documentCount: number;
}

/**
 * Result from a posting list lookup.
 */
export interface PostingListResult {
  /** Term that was looked up */
  term: string;
  /** Document IDs containing the term (sorted) */
  docIds: Uint32Array;
}

/** Binary search for `target` in strictly ascending `list`; returns index or -1. */
function binarySearchExact(list: number[], target: number): number {
  let lo = 0;
  let hi = list.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    const v = list[mid];
    if (v === target) return mid;
    if (v < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

/** Insert `docId` into strictly ascending `list` without duplicates (O(1) on append). */
function insertSortedUnique(list: number[], docId: number): void {
  const len = list.length;
  if (len === 0 || docId > list[len - 1]) {
    list.push(docId);
    return;
  }
  if (docId === list[len - 1]) return;
  let lo = 0;
  let hi = len - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    const v = list[mid];
    if (v === docId) return;
    if (v < docId) lo = mid + 1;
    else hi = mid - 1;
  }
  list.splice(lo, 0, docId);
}

/**
 * Optimized Inverted Index using integer document IDs.
 *
 * Memory Optimizations:
 * 1. Uses integer IDs instead of string entity names
 * 2. Stores posting lists as Uint32Array (4 bytes per ID vs ~20+ bytes per string)
 * 3. Maintains sorted posting lists for efficient intersection
 *
 * Performance Optimizations:
 * 1. Maintains sorted order incrementally via O(log n) binary search on re-index/remove
 * 2. Adaptive two-pointer merge + galloping search over reusable ping-pong Uint32Array buffers
 * 3. Resident WebAssembly linear-memory posting slab above crossover with automatic JS fallback
 * 4. Generation-stamped union avoiding Set<number> hashing allocations
 *
 * @example
 * ```typescript
 * const index = new OptimizedInvertedIndex();
 * index.addDocument('entity1', ['machine', 'learning', 'ai']);
 * index.addDocument('entity2', ['deep', 'learning', 'neural']);
 *
 * // Find documents containing both 'machine' AND 'learning'
 * const results = index.intersect(['machine', 'learning']);
 * console.log(results); // ['entity1']
 * ```
 */
export class OptimizedInvertedIndex implements IIndexHealth {
  /** Map from entity name to integer ID */
  private entityToId: Map<string, number> = new Map();

  /** Dense array mapping integer ID -> entity name (undefined when removed) */
  private idToEntity: Array<string | undefined> = [];

  /** Next available ID */
  private nextId: number = 0;

  /** Inverted index: term -> sorted array of document IDs */
  private postingLists: Map<string, Uint32Array> = new Map();

  /** Resident WASM linear-memory slab when finalized above crossover */
  private wasmSlab: PostingWasmSlab | null = null;

  /** Temporary posting lists (strictly sorted before finalization) */
  private tempPostingLists: Map<string, number[]> = new Map();

  /** Reverse index: document ID -> set of terms it contains (for O(terms) removal) */
  private docToTerms: Map<number, Set<string>> = new Map();

  /** Whether the index is finalized (posting lists converted to Uint32Array) */
  private finalized: boolean = false;

  /** Reusable ping-pong scratch buffers for JS multi-way intersections */
  private scratchA: Uint32Array = new Uint32Array(0);
  private scratchB: Uint32Array = new Uint32Array(0);

  /** Generation-stamped seen array for allocation-free union() */
  private unionSeen: Uint32Array = new Uint32Array(0);
  private unionStamp: number = 0;

  /**
   * Add a document to the index.
   *
   * @param entityName - Unique document identifier
   * @param terms - Array of terms in the document (should be lowercase)
   */
  addDocument(entityName: string, terms: string[]): void {
    // Unfinalize if already finalized (allows incremental updates)
    if (this.finalized) {
      this.unfinalize();
    }

    // Get or assign document ID
    let docId = this.entityToId.get(entityName);
    const isReindex = docId !== undefined;
    if (docId === undefined) {
      docId = this.nextId++;
      this.entityToId.set(entityName, docId);
      this.idToEntity[docId] = entityName;
    }

    // Remove old terms before re-indexing to prevent stale posting list entries.
    // Binary search keeps removal O(log |posting|) since temp lists stay sorted.
    if (isReindex) {
      const oldTerms = this.docToTerms.get(docId);
      if (oldTerms) {
        for (const term of oldTerms) {
          const postingList = this.tempPostingLists.get(term);
          if (!postingList) continue;
          const idx = binarySearchExact(postingList, docId);
          if (idx !== -1) {
            postingList.splice(idx, 1);
            if (postingList.length === 0) {
              this.tempPostingLists.delete(term);
            }
          }
        }
      }
    }

    // Add unique terms to sorted posting lists
    const seenTerms = new Set<string>();
    for (let i = 0; i < terms.length; i++) {
      const term = terms[i];
      if (seenTerms.has(term)) continue;
      seenTerms.add(term);

      let postingList = this.tempPostingLists.get(term);
      if (!postingList) {
        postingList = [docId];
        this.tempPostingLists.set(term, postingList);
      } else {
        insertSortedUnique(postingList, docId);
      }
    }

    // Keep the reverse index in sync with the unique terms for this document
    this.docToTerms.set(docId, seenTerms);
  }

  /**
   * Remove a document from the index.
   *
   * @param entityName - Document to remove
   * @returns True if document was found and removed
   */
  removeDocument(entityName: string): boolean {
    const docId = this.entityToId.get(entityName);
    if (docId === undefined) {
      return false;
    }

    // Unfinalize if needed
    if (this.finalized) {
      this.unfinalize();
    }

    // Remove from posting lists via O(log n) binary search
    const docTerms = this.docToTerms.get(docId);
    if (docTerms) {
      for (const term of docTerms) {
        const postingList = this.tempPostingLists.get(term);
        if (!postingList) continue;
        const idx = binarySearchExact(postingList, docId);
        if (idx !== -1) {
          postingList.splice(idx, 1);
          if (postingList.length === 0) {
            this.tempPostingLists.delete(term);
          }
        }
      }
    }
    this.docToTerms.delete(docId);

    // Remove ID mappings
    this.entityToId.delete(entityName);
    this.idToEntity[docId] = undefined;

    return true;
  }

  /**
   * Finalize the index by converting posting lists to Uint32Array.
   *
   * This should be called after bulk indexing for optimal memory usage.
   * Above the WASM crossover threshold, packs posting lists contiguously into
   * resident WebAssembly linear memory with zero-copy `Uint32Array` views.
   * The index can still be updated after finalization, but it will
   * temporarily use more memory during updates.
   */
  finalize(): void {
    if (this.finalized) return;

    this.postingLists.clear();
    this.wasmSlab = null;

    let totalPostings = 0;
    let maxPostingLen = 0;
    for (const list of this.tempPostingLists.values()) {
      const len = list.length;
      totalPostings += len;
      if (len > maxPostingLen) maxPostingLen = len;
    }

    const slab = PostingWasmSlab.tryCreate(
      this.tempPostingLists,
      totalPostings,
      maxPostingLen,
      this.postingLists,
    );

    if (slab) {
      this.wasmSlab = slab;
    } else if (totalPostings > 0) {
      // Pack into a single contiguous JS Uint32Array buffer to avoid per-term buffer overhead.
      const backing = new Uint32Array(totalPostings);
      let offset = 0;
      for (const [term, list] of this.tempPostingLists) {
        const len = list.length;
        const view = backing.subarray(offset, offset + len);
        for (let i = 0; i < len; i++) {
          view[i] = list[i];
        }
        this.postingLists.set(term, view);
        offset += len;
      }
    }

    // Clear temp posting lists to save memory
    this.tempPostingLists.clear();
    this.finalized = true;
  }

  /**
   * Convert finalized index back to mutable format.
   */
  private unfinalize(): void {
    if (!this.finalized) return;

    // Convert sorted Uint32Array views back to regular sorted arrays
    this.tempPostingLists.clear();
    for (const [term, arr] of this.postingLists) {
      const copy = new Array<number>(arr.length);
      for (let i = 0; i < arr.length; i++) copy[i] = arr[i];
      this.tempPostingLists.set(term, copy);
    }

    this.postingLists.clear();
    this.wasmSlab = null;
    this.finalized = false;
  }

  /**
   * Get posting list for a term.
   *
   * @param term - Term to look up
   * @returns Posting list result or undefined if term not found
   */
  getPostingList(term: string): PostingListResult | undefined {
    if (this.finalized) {
      const arr = this.postingLists.get(term);
      if (!arr) return undefined;
      return { term, docIds: arr };
    } else {
      const list = this.tempPostingLists.get(term);
      if (!list) return undefined;
      // Temp lists are maintained strictly sorted
      return { term, docIds: Uint32Array.from(list) };
    }
  }

  /**
   * Perform intersection of posting lists for multiple terms.
   *
   * Returns entity names that contain ALL specified terms.
   *
   * @param terms - Array of terms to intersect
   * @returns Array of entity names containing all terms
   */
  intersect(terms: string[]): string[] {
    const termCount = terms.length;
    if (termCount === 0) {
      return [];
    }

    // Ensure finalized for optimal performance
    if (!this.finalized) {
      this.finalize();
    }

    // Single-term fast path
    if (termCount === 1) {
      const list = this.postingLists.get(terms[0]);
      if (!list || list.length === 0) return [];
      return this.materializeIds(list, list.length);
    }

    // Resident WASM path (zero-copy multi-way merge / galloping intersection)
    if (this.wasmSlab !== null && isPostingWasmEnabled()) {
      const ranges = new Array<PostingRange>(termCount);
      for (let i = 0; i < termCount; i++) {
        const r = this.wasmSlab.getRange(terms[i]);
        if (!r || r.length === 0) return [];
        ranges[i] = r;
      }
      const { view, length } = this.wasmSlab.intersectMany(ranges);
      if (length === 0) return [];
      return this.materializeIds(view, length);
    }

    // Optimized JS path: smallest-first adaptive two-pointer / galloping over reusable ping-pong buffers
    const lists = new Array<Uint32Array>(termCount);
    for (let i = 0; i < termCount; i++) {
      const list = this.postingLists.get(terms[i]);
      if (!list || list.length === 0) {
        return [];
      }
      lists[i] = list;
    }

    lists.sort((a, b) => a.length - b.length);
    this.ensureScratch(lists[0].length);

    let cur = lists[0];
    let curLen = cur.length;
    let out = this.scratchA;

    for (let i = 1; i < lists.length; i++) {
      const next = lists[i];
      curLen = intersectSortedJsInto(cur, curLen, next, next.length, out);
      if (curLen === 0) {
        return [];
      }
      cur = out;
      out = out === this.scratchA ? this.scratchB : this.scratchA;
    }

    return this.materializeIds(cur, curLen);
  }

  /**
   * Perform union of posting lists for multiple terms.
   *
   * Returns entity names that contain ANY of the specified terms.
   *
   * @param terms - Array of terms to union
   * @returns Array of entity names containing any term
   */
  union(terms: string[]): string[] {
    if (terms.length === 0) {
      return [];
    }

    // Ensure finalized for optimal performance
    if (!this.finalized) {
      this.finalize();
    }

    if (terms.length === 1) {
      const list = this.postingLists.get(terms[0]);
      if (!list || list.length === 0) return [];
      return this.materializeIds(list, list.length);
    }

    const idSpace = this.nextId;
    if (idSpace <= 2_000_000) {
      if (this.unionSeen.length < idSpace) {
        let cap = Math.max(64, this.unionSeen.length);
        while (cap < idSpace) cap *= 2;
        this.unionSeen = new Uint32Array(cap);
        this.unionStamp = 0;
      }
      if (this.unionStamp === 0xffffffff) {
        this.unionSeen.fill(0);
        this.unionStamp = 0;
      }
      const stamp = ++this.unionStamp;
      const seen = this.unionSeen;
      const idToEntity = this.idToEntity;
      const out: string[] = [];

      for (let t = 0; t < terms.length; t++) {
        const list = this.postingLists.get(terms[t]);
        if (!list) continue;
        for (let i = 0; i < list.length; i++) {
          const id = list[i];
          if (seen[id] !== stamp) {
            seen[id] = stamp;
            out.push(idToEntity[id]!);
          }
        }
      }
      return out;
    }

    // Fallback for extremely sparse/large ID spaces
    const allIds = new Set<number>();
    for (let t = 0; t < terms.length; t++) {
      const list = this.postingLists.get(terms[t]);
      if (list) {
        for (let i = 0; i < list.length; i++) {
          allIds.add(list[i]);
        }
      }
    }
    const res = new Array<string>(allIds.size);
    let idx = 0;
    for (const id of allIds) {
      res[idx++] = this.idToEntity[id]!;
    }
    return res;
  }

  /**
   * Get entities containing a single term.
   *
   * @param term - Term to search for
   * @returns Array of entity names containing the term
   */
  search(term: string): string[] {
    if (!this.finalized) {
      const list = this.tempPostingLists.get(term);
      if (!list) return [];
      const res = new Array<string>(list.length);
      for (let i = 0; i < list.length; i++) {
        res[i] = this.idToEntity[list[i]]!;
      }
      return res;
    }

    const list = this.postingLists.get(term);
    if (!list) return [];
    return this.materializeIds(list, list.length);
  }

  private ensureScratch(minLen: number): void {
    if (this.scratchA.length >= minLen) return;
    let cap = Math.max(64, this.scratchA.length);
    while (cap < minLen) cap *= 2;
    this.scratchA = new Uint32Array(cap);
    this.scratchB = new Uint32Array(cap);
  }

  private materializeIds(ids: Uint32Array, length: number): string[] {
    const idToEntity = this.idToEntity;
    const out = new Array<string>(length);
    for (let i = 0; i < length; i++) {
      out[i] = idToEntity[ids[i]]!;
    }
    return out;
  }

  /**
   * Get memory usage statistics.
   */
  getMemoryUsage(): IndexMemoryUsage {
    let postingListBytes = 0;
    let termCount = 0;

    if (this.finalized) {
      for (const arr of this.postingLists.values()) {
        // Uint32Array uses 4 bytes per element
        postingListBytes += arr.byteLength;
        termCount++;
      }
    } else {
      for (const list of this.tempPostingLists.values()) {
        // Regular array uses 8 bytes per element (64-bit numbers in V8)
        // Plus array overhead
        postingListBytes += list.length * 8 + 32; // Approximate overhead
        termCount++;
      }
    }

    // Estimate ID map overhead
    // Map has ~100 bytes overhead + ~50 bytes per entry for string keys
    const docCount = this.entityToId.size;
    const idMapBytes =
      100 +
      docCount * 50 +
      docCount * 8; // number key is ~8 bytes

    // Estimate term index overhead
    // ~50 bytes per term entry (key + pointer)
    const termIndexBytes = termCount * 50;

    return {
      postingListBytes,
      idMapBytes,
      termIndexBytes,
      totalBytes: postingListBytes + idMapBytes + termIndexBytes,
      termCount,
      documentCount: docCount,
    };
  }

  /**
   * Clear the entire index.
   */
  clear(): void {
    this.entityToId.clear();
    this.idToEntity = [];
    this.postingLists.clear();
    this.wasmSlab = null;
    this.tempPostingLists.clear();
    this.docToTerms.clear();
    this.nextId = 0;
    this.finalized = false;
  }

  /**
   * Get the number of documents in the index.
   */
  get documentCount(): number {
    return this.entityToId.size;
  }

  /**
   * Get the number of unique terms in the index.
   */
  get termCount(): number {
    return this.finalized
      ? this.postingLists.size
      : this.tempPostingLists.size;
  }

  /**
   * Check if an entity is indexed.
   */
  hasDocument(entityName: string): boolean {
    return this.entityToId.has(entityName);
  }

  /**
   * Check if a term exists in the index.
   */
  hasTerm(term: string): boolean {
    return this.finalized
      ? this.postingLists.has(term)
      : this.tempPostingLists.has(term);
  }

  /**
   * Health snapshot for `IndexHealthMonitor`.
   *
   * Staleness is `'unknown'` for an empty / never-built index, `'dirty'`
   * when there are pending writes that have not been finalised into
   * `Uint32Array` posting lists, and `'fresh'` otherwise.
   */
  health(): IndexHealthSnapshot {
    const usage = this.getMemoryUsage();
    const pendingWrites = this.tempPostingLists.size > 0;
    const initialized = this.entityToId.size > 0;
    let staleness: 'fresh' | 'dirty' | 'unknown';
    if (!initialized) {
      staleness = 'unknown';
    } else if (pendingWrites) {
      staleness = 'dirty';
    } else {
      staleness = 'fresh';
    }
    return {
      name: 'inverted',
      initialized,
      documentCount: usage.documentCount,
      approxMemoryBytes: usage.totalBytes,
      staleness,
      extras: { termCount: usage.termCount, finalized: this.finalized },
    };
  }
}
