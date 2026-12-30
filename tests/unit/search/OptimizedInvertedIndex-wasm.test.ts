/**
 * OptimizedInvertedIndex WebAssembly vs JS Fallback Parity Tests
 *
 * Exercises BOTH the resident WASM linear-memory posting slab path (above
 * POSTING_WASM_MIN_TOTAL) and the optimized pure-JS fallback path across:
 * - Balanced two-pointer intersections
 * - Unbalanced galloping intersections (bLen >= 8 * aLen)
 * - Multi-way (3-way and 4-way) intersections and empty intersections
 * - Re-indexing existing documents (out-of-order ID insertion), removals,
 *   and finalize/unfinalize round-trips
 * - Generation-stamped union and repeated union calls
 */

import { describe, it, expect, afterEach } from 'vitest';
import { OptimizedInvertedIndex } from '../../../src/search/OptimizedInvertedIndex.js';
import {
  isPostingWasmAvailable,
  isPostingWasmEnabled,
  setPostingWasmEnabled,
  POSTING_WASM_MIN_TOTAL,
} from '../../../src/utils/wasm/postingOpsKernel.js';

function lcg(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function buildLargeIndex(numDocs: number, seed: number): OptimizedInvertedIndex {
  const rand = lcg(seed);
  const idx = new OptimizedInvertedIndex();
  for (let i = 0; i < numDocs; i++) {
    const terms: string[] = ['all'];
    if (rand() < 0.5) terms.push('commonA');
    if (rand() < 0.5) terms.push('commonB');
    if (rand() < 0.1) terms.push('medA');
    if (rand() < 0.02) terms.push('rareA');
    if (i % 200 === 0) terms.push('tinyA');
    if (i === 0 || i === numDocs - 1) terms.push('endpoints');
    idx.addDocument(`doc_${i}`, terms);
  }
  idx.finalize();
  return idx;
}

afterEach(() => {
  setPostingWasmEnabled(true);
});

describe('OptimizedInvertedIndex WASM vs JS fallback parity', () => {
  it('compiles the embedded postingOps WASM module in Node', () => {
    expect(isPostingWasmAvailable()).toBe(true);
    expect(isPostingWasmEnabled()).toBe(true);
    expect(POSTING_WASM_MIN_TOTAL).toBe(4096);
  });

  it('produces identical results across WASM and JS paths for balanced, galloping, and multi-way queries', () => {
    // 3000 docs * ~2.1 terms = ~6300 total postings > POSTING_WASM_MIN_TOTAL (4096)
    setPostingWasmEnabled(true);
    const wasmIdx = buildLargeIndex(3000, 1337);

    setPostingWasmEnabled(false);
    const jsIdx = buildLargeIndex(3000, 1337);

    const queries: string[][] = [
      ['commonA'],
      ['commonA', 'commonB'],                     // balanced two-pointer
      ['tinyA', 'commonA'],                       // unbalanced galloping (15 vs ~1500)
      ['rareA', 'all'],                           // unbalanced galloping (~60 vs 3000)
      ['endpoints', 'all'],                       // boundary docIds (0 and N-1)
      ['rareA', 'medA', 'commonA', 'commonB'],    // 4-way multi-step ping-pong
      ['commonA', 'nonexistent'],                 // missing term
      ['tinyA', 'rareA', 'endpoints'],            // sparse 3-way
    ];

    for (const q of queries) {
      setPostingWasmEnabled(true);
      const wasmRes = wasmIdx.intersect(q);
      setPostingWasmEnabled(false);
      const jsRes = jsIdx.intersect(q);
      expect(wasmRes, `query=${q.join(',')}`).toEqual(jsRes);
    }

    // Verify union parity across multiple repeated calls (generation stamp increments)
    for (let round = 0; round < 3; round++) {
      setPostingWasmEnabled(true);
      const wU = wasmIdx.union(['medA', 'rareA', 'tinyA']);
      setPostingWasmEnabled(false);
      const jU = jsIdx.union(['medA', 'rareA', 'tinyA']);
      expect(new Set(wU)).toEqual(new Set(jU));
      expect(wU.length).toBe(jU.length);
    }
  });

  it('maintains sorted order and parity across re-index, removal, and unfinalize/finalize cycles', () => {
    for (const enabled of [true, false]) {
      setPostingWasmEnabled(enabled);
      const idx = buildLargeIndex(2500, 42);

      // Re-index early document (doc_0) with new terms after finalization -> forces binary insert at front
      idx.addDocument('doc_0', ['commonA', 'commonB', 'reindexed']);
      // Remove a middle document
      expect(idx.removeDocument('doc_500')).toBe(true);
      expect(idx.removeDocument('doc_500')).toBe(false);

      // Unfinalized getPostingList must still be strictly sorted
      const unfin = idx.getPostingList('commonA')!;
      for (let i = 1; i < unfin.docIds.length; i++) {
        expect(unfin.docIds[i]).toBeGreaterThan(unfin.docIds[i - 1]);
      }

      idx.finalize();

      // Re-indexed doc_0 appears in ['reindexed', 'commonA', 'commonB']
      expect(idx.intersect(['reindexed', 'commonA', 'commonB'])).toEqual(['doc_0']);
      // Removed doc_500 is absent
      expect(idx.intersect(['all'])).not.toContain('doc_500');
      expect(idx.documentCount).toBe(2499);

      // Finalized posting lists remain strictly sorted Uint32Arrays
      const fin = idx.getPostingList('commonA')!;
      expect(fin.docIds).toBeInstanceOf(Uint32Array);
      for (let i = 1; i < fin.docIds.length; i++) {
        expect(fin.docIds[i]).toBeGreaterThan(fin.docIds[i - 1]);
      }
    }
  });
});
