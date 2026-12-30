/**
 * WebAssembly SIMD vs JS Fallback Parity & Edge-Case Tests
 *
 * Exercises BOTH the AssemblyScript WASM SIMD path (`f32x4` and `u8x16 -> f32x4`)
 * and the optimized JavaScript fallback path across:
 * - InMemoryVectorStore (above & below crossover, non-multiple-of-16 dims, ties, zero, NaN, extreme float64)
 * - QuantizedVectorStore (asymmetric quantized & full precision, above & below crossover)
 * - Direct Float32VectorSlab & Uint8QuantizedSlab promotion and capacity growth
 */

import { describe, it, expect, afterEach } from 'vitest';
import { InMemoryVectorStore, cosineSimilarity } from '../../../src/search/VectorStore.js';
import { QuantizedVectorStore } from '../../../src/search/QuantizedVectorStore.js';
import {
  Float32VectorSlab,
  Uint8QuantizedSlab,
  isVectorWasmAvailable,
  isVectorWasmEnabled,
  setVectorWasmEnabled,
  VECTOR_WASM_MIN_DIM,
  VECTOR_WASM_MIN_ELEMENTS,
} from '../../../src/utils/wasm/vectorSimKernel.js';

function lcg(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function makeCorpus(count: number, dim: number, seed: number): Array<[string, number[]]> {
  const rand = lcg(seed);
  const out: Array<[string, number[]]> = [];
  for (let i = 0; i < count; i++) {
    const v = new Array<number>(dim);
    for (let d = 0; d < dim; d++) v[d] = rand() * 2 - 1;
    out.push([`e${i}`, v]);
  }
  return out;
}

afterEach(() => {
  setVectorWasmEnabled(true);
});

describe('WASM SIMD vector similarity parity & fallbacks', () => {
  it('compiles the embedded SIMD WASM module in Node', () => {
    expect(isVectorWasmAvailable()).toBe(true);
    expect(isVectorWasmEnabled()).toBe(true);
  });

  describe('InMemoryVectorStore WASM SIMD vs JS fallback parity', () => {
    // Test multiple dimensions including non-multiples of 4 and 16 to cover SIMD tail loops
    it.each([
      [300, 17],   // N*D = 5100 >= 4096, dim % 16 = 1
      [150, 31],   // N*D = 4650 >= 4096, dim % 16 = 15
      [100, 64],   // N*D = 6400 >= 4096, exact multiple of 16
      [64, 131],   // N*D = 8384 >= 4096, dim % 16 = 3
      [40, 384],   // N*D = 15360 >= 4096, standard embedding dim
    ])('matches exact cosineSimilarity within 1e-5 for N=%i D=%i in both WASM and JS paths', (n, dim) => {
      const corpus = makeCorpus(n, dim, n * 17 + dim);
      const query = makeCorpus(1, dim, 9999 + dim)[0][1];

      // Reference exact Float64 top-10
      const reference = corpus
        .map(([name, vec], order) => ({ name, score: cosineSimilarity(query, vec), order }))
        .sort((a, b) => b.score - a.score || a.order - b.order)
        .slice(0, 10);

      // Run with WASM SIMD enabled
      setVectorWasmEnabled(true);
      const wasmStore = new InMemoryVectorStore();
      wasmStore.loadFrom(corpus);
      const wasmResults = wasmStore.search(query, 10);

      // Run with WASM disabled (optimized JS fallback)
      setVectorWasmEnabled(false);
      const jsStore = new InMemoryVectorStore();
      jsStore.loadFrom(corpus);
      const jsResults = jsStore.search(query, 10);

      expect(wasmResults).toHaveLength(10);
      expect(jsResults).toHaveLength(10);
      expect(wasmResults.map(r => r.name)).toEqual(reference.map(r => r.name));
      expect(jsResults.map(r => r.name)).toEqual(reference.map(r => r.name));

      for (let i = 0; i < 10; i++) {
        expect(Math.abs(wasmResults[i].score - reference[i].score)).toBeLessThan(1e-5);
        expect(Math.abs(jsResults[i].score - reference[i].score)).toBeLessThan(1e-5);
        expect(Math.abs(wasmResults[i].score - jsResults[i].score)).toBeLessThan(1e-6);
      }
    });

    it('handles ties, zero vectors, NaN vectors, and dimension mismatch above crossover in both paths', () => {
      const dim = 64;
      const zero = new Array<number>(dim).fill(0);
      const unitA = new Array<number>(dim).fill(0);
      unitA[0] = 1;
      const unitB = new Array<number>(dim).fill(0);
      unitB[1] = 1;
      const nanVec = new Array<number>(dim).fill(0);
      nanVec[5] = Number.NaN;
      const wrongDim = new Array<number>(dim + 3).fill(1);

      const build = (): InMemoryVectorStore => {
        const s = new InMemoryVectorStore();
        // Push above VECTOR_WASM_MIN_ELEMENTS (100 * 64 = 6400 >= 4096)
        s.add('tie-first', unitA);
        s.add('tie-second', [...unitA]);
        s.add('zero-vec', zero);
        s.add('wrong-dim', wrongDim);
        s.add('orth', unitB);
        for (let i = 0; i < 95; i++) {
          const v = new Array<number>(dim).fill(0);
          v[2] = 1;
          s.add(`bg-${i}`, v);
        }
        return s;
      };

      for (const enabled of [true, false]) {
        setVectorWasmEnabled(enabled);
        const store = build();

        const res = store.search(unitA, 5);
        expect(res.map(r => r.name)).toEqual(['tie-first', 'tie-second', 'zero-vec', 'orth', 'bg-0']);
        expect(res[0].score).toBeCloseTo(1, 6);
        expect(res[1].score).toBeCloseTo(1, 6);
        expect(res[2].score).toBe(0);

        // Zero query returns 0 for all matching-dim vectors in insertion order
        const zeroRes = store.search(zero, 3);
        expect(zeroRes.map(r => r.name)).toEqual(['tie-first', 'tie-second', 'zero-vec']);
        expect(zeroRes.every(r => r.score === 0)).toBe(true);

        // Edge k values
        expect(store.search(unitA, 0)).toEqual([]);
        expect(store.search(unitA, -5)).toEqual([]);
        expect(store.search(unitA, Number.NaN)).toEqual([]);

        // NaN vector at slot 0 stays at root when k=1 (exact pin parity)
        const nanStore = new InMemoryVectorStore();
        nanStore.add('nan0', nanVec);
        for (let i = 0; i < 70; i++) nanStore.add(`u${i}`, unitA);
        const nanTop = nanStore.search(unitA, 1);
        expect(nanTop).toHaveLength(1);
        expect(nanTop[0].name).toBe('nan0');
        expect(Number.isNaN(nanTop[0].score)).toBe(true);
      }
    });

    it('handles incremental add, update, remove, and crossover promotion seamlessly', () => {
      setVectorWasmEnabled(true);
      const dim = 64;
      const store = new InMemoryVectorStore();

      // Start below crossover (10 * 64 = 640 < 4096)
      const initial = makeCorpus(10, dim, 101);
      for (const [name, vec] of initial) store.add(name, vec);
      const query = initial[0][1];
      expect(store.search(query, 1)[0].name).toBe('e0');

      // Incrementally grow past crossover (100 * 64 = 6400 >= 4096)
      const more = makeCorpus(90, dim, 202);
      for (let i = 0; i < more.length; i++) store.add(`m${i}`, more[i][1]);
      expect(store.search(query, 1)[0].name).toBe('e0');

      // In-place update of existing entity flips it to opposite direction
      store.add('e0', query.map(x => -x));
      expect(store.search(query, 1)[0].name).not.toBe('e0');

      // Add a new exact match after promotion
      store.add('exact-hit', query);
      const hit = store.search(query, 1)[0];
      expect(hit.name).toBe('exact-hit');
      expect(hit.score).toBeCloseTo(1, 5);

      // Remove exact-hit and verify rebuild works
      expect(store.remove('exact-hit')).toBe(true);
      expect(store.search(query, 1)[0].name).not.toBe('exact-hit');
    });

    it('falls back to Float64 when vectors exceed Float32 numeric range', () => {
      setVectorWasmEnabled(true);
      const dim = 64;
      const store = new InMemoryVectorStore();
      const huge = new Array<number>(dim).fill(1e100);
      const orthHuge = new Array<number>(dim).fill(0);
      orthHuge[0] = 1e100;
      store.add('huge', huge);
      store.add('orth', orthHuge);
      for (let i = 0; i < 80; i++) store.add(`bg${i}`, orthHuge);

      const res = store.search(huge, 2);
      expect(res[0].name).toBe('huge');
      expect(res[0].score).toBeCloseTo(1, 6);
    });
  });

  describe('QuantizedVectorStore WASM SIMD vs JS fallback parity', () => {
    it.each([
      [150, 31],  // N*D = 4650 >= 4096, odd tail
      [120, 64],  // N*D = 7680 >= 4096
      [64, 129],  // N*D = 8256 >= 4096, dim % 16 = 1
      [40, 384],  // N*D = 15360 >= 4096
    ])('matches asymmetric & full-precision search across WASM and JS fallback for N=%i D=%i', (n, dim) => {
      const corpus = makeCorpus(n, dim, n * 37 + dim);
      const query = makeCorpus(1, dim, 5555 + dim)[0][1];

      // Quantized asymmetric mode
      setVectorWasmEnabled(true);
      const qWasm = new QuantizedVectorStore({ minVectorsForQuantization: 10, asymmetric: true });
      for (const [id, vec] of corpus) qWasm.add(id, vec);
      const qWasmRes = qWasm.search(query, 10);

      setVectorWasmEnabled(false);
      const qJs = new QuantizedVectorStore({ minVectorsForQuantization: 10, asymmetric: true });
      for (const [id, vec] of corpus) qJs.add(id, vec);
      const qJsRes = qJs.search(query, 10);

      expect(qWasmRes).toHaveLength(10);
      expect(qWasmRes.map(r => r.id)).toEqual(qJsRes.map(r => r.id));
      for (let i = 0; i < 10; i++) {
        expect(qWasmRes[i].quantized).toBe(true);
        expect(Math.abs(qWasmRes[i].similarity - qJsRes[i].similarity)).toBeLessThan(1e-6);
      }

      // Also verify computeSimilarity matches search similarity
      const direct = qWasm.computeSimilarity(query, qWasmRes[0].id);
      expect(direct).toBeDefined();
      expect(Math.abs(direct! - qWasmRes[0].similarity)).toBeLessThan(1e-6);

      // Full-precision mode (asymmetric: false)
      setVectorWasmEnabled(true);
      const fWasm = new QuantizedVectorStore({ minVectorsForQuantization: 10, asymmetric: false });
      for (const [id, vec] of corpus) fWasm.add(id, vec);
      const fWasmRes = fWasm.search(query, 10);

      setVectorWasmEnabled(false);
      const fJs = new QuantizedVectorStore({ minVectorsForQuantization: 10, asymmetric: false });
      for (const [id, vec] of corpus) fJs.add(id, vec);
      const fJsRes = fJs.search(query, 10);

      expect(fWasmRes.map(r => r.id)).toEqual(fJsRes.map(r => r.id));
      for (let i = 0; i < 10; i++) {
        expect(fWasmRes[i].quantized).toBe(false);
        expect(Math.abs(fWasmRes[i].similarity - fJsRes[i].similarity)).toBeLessThan(1e-6);
      }
    });

    it('handles zero query, mismatched query dim, incremental add/remove in quantized store', () => {
      const dim = 64;
      const corpus = makeCorpus(80, dim, 777);
      const zero = new Array<number>(dim).fill(0);

      for (const enabled of [true, false]) {
        setVectorWasmEnabled(enabled);
        const store = new QuantizedVectorStore({ minVectorsForQuantization: 10 });
        for (const [id, vec] of corpus) store.add(id, vec);

        // Zero query returns 0 similarity
        const zeroRes = store.search(zero, 5);
        expect(zeroRes).toHaveLength(5);
        expect(zeroRes.every(r => r.similarity === 0 && r.quantized)).toBe(true);

        // Mismatched query dimension returns 0 similarity for all kept items
        const badDimRes = store.search([1, 2, 3], 4);
        expect(badDimRes).toHaveLength(4);
        expect(badDimRes.map(r => r.id)).toEqual(['e0', 'e1', 'e2', 'e3']);
        expect(badDimRes.every(r => r.similarity === 0)).toBe(true);

        // Incremental add & remove after initial slab build
        const target = corpus[0][1];
        store.add('new-exact', target);
        const afterAdd = store.search(target, 2);
        expect(afterAdd.map(r => r.id)).toContain('new-exact');

        store.remove('new-exact');
        const afterRemove = store.search(target, 2);
        expect(afterRemove.map(r => r.id)).not.toContain('new-exact');
      }
    });
  });

  describe('Linear-memory slab residency and promotion', () => {
    it('promotes Float32VectorSlab to WASM linear memory only above crossover', () => {
      setVectorWasmEnabled(true);
      const dim = VECTOR_WASM_MIN_DIM * 2; // 32
      const belowCount = Math.floor(VECTOR_WASM_MIN_ELEMENTS / dim) - 1;
      const slab = new Float32VectorSlab(dim, belowCount, false);
      const v = new Array<number>(dim).fill(1);
      for (let i = 0; i < belowCount; i++) slab.setRow(i, v);

      slab.batchCosine(v, true);
      expect(slab.isWasmResident()).toBe(false);

      // Grow past crossover
      slab.ensureCapacity(belowCount + 10);
      for (let i = belowCount; i < belowCount + 10; i++) slab.setRow(i, v);
      const scores = slab.batchCosine(v, true);
      expect(slab.isWasmResident()).toBe(true);
      expect(scores[0]).toBeCloseTo(1, 5);
    });

    it('promotes Uint8QuantizedSlab to WASM linear memory above crossover and preserves rows on growth', () => {
      setVectorWasmEnabled(true);
      const dim = 64;
      const slab = new Uint8QuantizedSlab(dim, 8, false);
      const q = new Uint8Array(dim).fill(200);
      const query = new Array<number>(dim).fill(0.5);

      for (let i = 0; i < 80; i++) {
        slab.ensureCapacity(i + 1);
        slab.setRow(i, q, 0.01, -1);
      }
      const scores = slab.batchAsymmetricCosine(query, 0.01, -1);
      expect(slab.isWasmResident()).toBe(true);
      expect(scores[0]).toBeCloseTo(1, 5);
      expect(scores[79]).toBeCloseTo(1, 5);
    });
  });
});
