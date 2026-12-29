/**
 * Track B Loop 3: Comprehensive WASM vs Already-Optimized JS Shootout
 *
 * Run: npx tsx benchmarks/opt-wasm-eval-bench.ts
 *
 * Evaluates four candidate domains head-to-head against already-optimized flat
 * typed-array JavaScript, measuring BOTH resident and copy-per-call costs plus
 * cold WebAssembly compile/instantiate latency:
 *   1. Posting-list intersection (sorted Uint32Array two-pointer & galloping) + SIMD v128 bitset AND
 *   2. BM25 batch scoring over packed typed arrays
 *   3. Hashing & dedupe: 64-bit SimHash Hamming scan (i64.popcnt vs JS SWAR) + batch FNV-1a
 *   4. CSR typed-array Graph Traversal: PageRank power iterations + Brandes Betweenness Centrality
 */
import { performance } from 'node:perf_hooks';
import asc from 'assemblyscript/asc';

const SHOOTOUT_WASM_SOURCE = `
// ==================== 1. Posting Intersection & SIMD Bitset ====================

export function intersectTwoPointer(
  aPtr: usize, aLen: i32,
  bPtr: usize, bLen: i32,
  outPtr: usize,
): i32 {
  let i: usize = 0;
  let j: usize = 0;
  let k: usize = 0;
  const aEnd: usize = (<usize>aLen) << 2;
  const bEnd: usize = (<usize>bLen) << 2;
  while (i < aEnd && j < bEnd) {
    const va: u32 = load<u32>(aPtr + i);
    const vb: u32 = load<u32>(bPtr + j);
    if (va == vb) {
      store<u32>(outPtr + k, va);
      k += 4;
      i += 4;
      j += 4;
    } else if (va < vb) {
      i += 4;
    } else {
      j += 4;
    }
  }
  return <i32>(k >> 2);
}

export function intersectGallop(
  aPtr: usize, aLen: i32,
  bPtr: usize, bLen: i32,
  outPtr: usize,
): i32 {
  // Assumes aLen <= bLen
  let j: i32 = 0;
  let k: usize = 0;
  for (let i: i32 = 0; i < aLen; i++) {
    const target: u32 = load<u32>(aPtr + ((<usize>i) << 2));
    if (j >= bLen) break;
    let cur: u32 = load<u32>(bPtr + ((<usize>j) << 2));
    if (cur < target) {
      let step: i32 = 1;
      let hi: i32 = j + step;
      while (hi < bLen && load<u32>(bPtr + ((<usize>hi) << 2)) < target) {
        j = hi;
        step <<= 1;
        hi = j + step;
      }
      let lo: i32 = j + 1;
      if (hi >= bLen) hi = bLen - 1;
      while (lo <= hi) {
        const mid: i32 = (lo + hi) >>> 1;
        const mv: u32 = load<u32>(bPtr + ((<usize>mid) << 2));
        if (mv < target) lo = mid + 1;
        else hi = mid - 1;
      }
      j = lo;
      if (j >= bLen) break;
      cur = load<u32>(bPtr + ((<usize>j) << 2));
    }
    if (cur == target) {
      store<u32>(outPtr + k, target);
      k += 4;
      j++;
    }
  }
  return <i32>(k >> 2);
}

export function bitsetAndSimd(
  aPtr: usize, bPtr: usize, outPtr: usize, wordsU32: i32,
): i32 {
  const bytes: usize = (<usize>wordsU32) << 2;
  const vecEnd: usize = bytes & ~(<usize>63);
  let i: usize = 0;
  let count: i32 = 0;
  for (; i < vecEnd; i += 64) {
    const v0 = v128.and(v128.load(aPtr + i), v128.load(bPtr + i));
    const v1 = v128.and(v128.load(aPtr + i + 16), v128.load(bPtr + i + 16));
    const v2 = v128.and(v128.load(aPtr + i + 32), v128.load(bPtr + i + 32));
    const v3 = v128.and(v128.load(aPtr + i + 48), v128.load(bPtr + i + 48));
    v128.store(outPtr + i, v0);
    v128.store(outPtr + i + 16, v1);
    v128.store(outPtr + i + 32, v2);
    v128.store(outPtr + i + 48, v3);
    count += <i32>popcnt<u64>(i64x2.extract_lane(v0, 0)) + <i32>popcnt<u64>(i64x2.extract_lane(v0, 1))
      + <i32>popcnt<u64>(i64x2.extract_lane(v1, 0)) + <i32>popcnt<u64>(i64x2.extract_lane(v1, 1))
      + <i32>popcnt<u64>(i64x2.extract_lane(v2, 0)) + <i32>popcnt<u64>(i64x2.extract_lane(v2, 1))
      + <i32>popcnt<u64>(i64x2.extract_lane(v3, 0)) + <i32>popcnt<u64>(i64x2.extract_lane(v3, 1));
  }
  for (; i < bytes; i += 4) {
    const w: u32 = load<u32>(aPtr + i) & load<u32>(bPtr + i);
    store<u32>(outPtr + i, w);
    count += <i32>popcnt<u32>(w);
  }
  return count;
}

// ==================== 2. BM25 Batch Scoring ====================

export function bm25Accumulate(
  docIdsPtr: usize,
  tfsPtr: usize,
  docLensPtr: usize,
  scoresPtr: usize,
  postingLen: i32,
  idf: f32,
  k1: f32,
  k1OneMinusB: f32,
  k1BOverAvg: f32,
): void {
  const k1Plus1: f32 = k1 + 1.0;
  const idfTimesK1P1: f32 = idf * k1Plus1;
  const end: usize = <usize>postingLen;
  for (let i: usize = 0; i < end; i++) {
    const docId: usize = <usize>load<u32>(docIdsPtr + (i << 2));
    const tf: f32 = <f32>load<u16>(tfsPtr + (i << 1));
    const dl: f32 = <f32>load<u32>(docLensPtr + (docId << 2));
    const denom: f32 = tf + k1OneMinusB + k1BOverAvg * dl;
    const scoreAddr: usize = scoresPtr + (docId << 2);
    store<f32>(scoreAddr, load<f32>(scoreAddr) + (idfTimesK1P1 * tf) / denom);
  }
}

// ==================== 3. Hashing & 64-bit Hamming Scan ====================

export function hammingScan64(
  hashesPtr: usize,
  count: i32,
  qLo: u32,
  qHi: u32,
  maxDist: i32,
  outIdxPtr: usize,
): i32 {
  const q: u64 = (<u64>qLo) | ((<u64>qHi) << 32);
  const n: usize = <usize>count;
  const maxU: u64 = <u64>maxDist;
  let hits: i32 = 0;
  for (let i: usize = 0; i < n; i++) {
    const h: u64 = load<u64>(hashesPtr + (i << 3));
    if (popcnt<u64>(h ^ q) <= maxU) {
      store<u32>(outIdxPtr + ((<usize>hits) << 2), <u32>i);
      hits++;
    }
  }
  return hits;
}

export function batchFnv1a32(
  bytesPtr: usize,
  offsetsPtr: usize,
  count: i32,
  outPtr: usize,
): void {
  const n: usize = <usize>count;
  for (let i: usize = 0; i < n; i++) {
    let p: usize = bytesPtr + (<usize>load<u32>(offsetsPtr + (i << 2)));
    const end: usize = bytesPtr + (<usize>load<u32>(offsetsPtr + ((i + 1) << 2)));
    let hash: u32 = 2166136261;
    while (p < end) {
      hash ^= <u32>load<u8>(p);
      hash = hash * 16777619;
      p++;
    }
    store<u32>(outPtr + (i << 2), hash);
  }
}

// ==================== 4. CSR PageRank & Brandes Betweenness ====================

export function csrPageRank(
  outOffsetsPtr: usize,
  outTargetsPtr: usize,
  ranksPtr: usize,
  nextRanksPtr: usize,
  n: i32,
  damping: f64,
  maxIter: i32,
  tolerance: f64,
): i32 {
  const nU: usize = <usize>n;
  const invN: f64 = 1.0 / (<f64>n);
  const baseScore: f64 = (1.0 - damping) * invN;

  for (let i: usize = 0; i < nU; i++) {
    store<f64>(ranksPtr + (i << 3), invN);
  }

  let curPtr: usize = ranksPtr;
  let nxtPtr: usize = nextRanksPtr;
  let iter: i32 = 0;

  for (; iter < maxIter; iter++) {
    for (let i: usize = 0; i < nU; i++) {
      store<f64>(nxtPtr + (i << 3), baseScore);
    }

    let danglingSum: f64 = 0.0;
    for (let u: usize = 0; u < nU; u++) {
      const start: usize = <usize>load<i32>(outOffsetsPtr + (u << 2));
      const end: usize = <usize>load<i32>(outOffsetsPtr + ((u + 1) << 2));
      const rankU: f64 = load<f64>(curPtr + (u << 3));
      const deg: usize = end - start;
      if (deg == 0) {
        danglingSum += rankU;
      } else {
        const contrib: f64 = damping * rankU / (<f64>deg);
        for (let e: usize = start; e < end; e++) {
          const v: usize = <usize>load<i32>(outTargetsPtr + (e << 2));
          const addr: usize = nxtPtr + (v << 3);
          store<f64>(addr, load<f64>(addr) + contrib);
        }
      }
    }

    const danglingContrib: f64 = damping * danglingSum * invN;
    let diff: f64 = 0.0;
    for (let i: usize = 0; i < nU; i++) {
      const addrNxt: usize = nxtPtr + (i << 3);
      const vNew: f64 = load<f64>(addrNxt) + danglingContrib;
      store<f64>(addrNxt, vNew);
      const d: f64 = vNew - load<f64>(curPtr + (i << 3));
      diff += d < 0.0 ? -d : d;
    }

    const tmp: usize = curPtr;
    curPtr = nxtPtr;
    nxtPtr = tmp;
    if (diff < tolerance) {
      iter++;
      break;
    }
  }

  // Ensure final result resides at ranksPtr
  if (curPtr != ranksPtr) {
    for (let i: usize = 0; i < nU; i++) {
      store<f64>(ranksPtr + (i << 3), load<f64>(curPtr + (i << 3)));
    }
  }
  return iter;
}

export function csrBrandes(
  adjOffsetsPtr: usize,
  adjTargetsPtr: usize,
  bcPtr: usize,
  scratchPtr: usize, // Layout: dist[n](i32) | queue[n](i32) | stack[n](i32) | sigma[n](f64) | delta[n](f64)
  n: i32,
): void {
  const nU: usize = <usize>n;
  const distPtr: usize = scratchPtr;
  const queuePtr: usize = distPtr + (nU << 2);
  const stackPtr: usize = queuePtr + (nU << 2);
  const sigmaPtr: usize = (stackPtr + (nU << 2) + 7) & ~(<usize>7);
  const deltaPtr: usize = sigmaPtr + (nU << 3);

  for (let i: usize = 0; i < nU; i++) {
    store<f64>(bcPtr + (i << 3), 0.0);
  }

  for (let s: i32 = 0; s < n; s++) {
    for (let i: usize = 0; i < nU; i++) {
      store<i32>(distPtr + (i << 2), -1);
      store<f64>(sigmaPtr + (i << 3), 0.0);
      store<f64>(deltaPtr + (i << 3), 0.0);
    }
    const sU: usize = <usize>s;
    store<i32>(distPtr + (sU << 2), 0);
    store<f64>(sigmaPtr + (sU << 3), 1.0);
    store<i32>(queuePtr, s);
    let qHead: i32 = 0;
    let qTail: i32 = 1;
    let sTop: i32 = 0;

    while (qHead < qTail) {
      const v: i32 = load<i32>(queuePtr + ((<usize>qHead) << 2));
      qHead++;
      store<i32>(stackPtr + ((<usize>sTop) << 2), v);
      sTop++;

      const vU: usize = <usize>v;
      const dv: i32 = load<i32>(distPtr + (vU << 2));
      const sv: f64 = load<f64>(sigmaPtr + (vU << 3));
      const start: usize = <usize>load<i32>(adjOffsetsPtr + (vU << 2));
      const end: usize = <usize>load<i32>(adjOffsetsPtr + ((vU + 1) << 2));

      for (let e: usize = start; e < end; e++) {
        const w: i32 = load<i32>(adjTargetsPtr + (e << 2));
        const wU: usize = <usize>w;
        const dw: i32 = load<i32>(distPtr + (wU << 2));
        if (dw < 0) {
          store<i32>(distPtr + (wU << 2), dv + 1);
          store<i32>(queuePtr + ((<usize>qTail) << 2), w);
          qTail++;
          store<f64>(sigmaPtr + (wU << 3), sv);
        } else if (dw == dv + 1) {
          store<f64>(sigmaPtr + (wU << 3), load<f64>(sigmaPtr + (wU << 3)) + sv);
        }
      }
    }

    // Back-propagation using inverse-distance check (avoids predecessor list allocations!)
    while (sTop > 0) {
      sTop--;
      const w: i32 = load<i32>(stackPtr + ((<usize>sTop) << 2));
      const wU: usize = <usize>w;
      const dw: i32 = load<i32>(distPtr + (wU << 2));
      const sw: f64 = load<f64>(sigmaPtr + (wU << 3));
      const delW: f64 = load<f64>(deltaPtr + (wU << 3));
      if (w != s) {
        const bcAddr: usize = bcPtr + (wU << 3);
        store<f64>(bcAddr, load<f64>(bcAddr) + delW);
      }
      if (dw > 0) {
        const factor: f64 = (1.0 + delW) / sw;
        const targetDist: i32 = dw - 1;
        const start: usize = <usize>load<i32>(adjOffsetsPtr + (wU << 2));
        const end: usize = <usize>load<i32>(adjOffsetsPtr + ((wU + 1) << 2));
        for (let e: usize = start; e < end; e++) {
          const v: i32 = load<i32>(adjTargetsPtr + (e << 2));
          const vU: usize = <usize>v;
          if (load<i32>(distPtr + (vU << 2)) == targetDist) {
            const dAddr: usize = deltaPtr + (vU << 3);
            store<f64>(dAddr, load<f64>(dAddr) + load<f64>(sigmaPtr + (vU << 3)) * factor);
          }
        }
      }
    }
  }
}
`;

const compiled = await asc.compileString(SHOOTOUT_WASM_SOURCE, {
  runtime: 'stub',
  optimizeLevel: 3,
  shrinkLevel: 0,
  noAssert: true,
  enable: 'simd',
  importMemory: true,
});
if (compiled.error || !compiled.binary) {
  throw new Error(`asc failed: ${compiled.stderr.toString()}`);
}

const mem = new WebAssembly.Memory({ initial: 512 }); // 32 MB scratch for shootout
const mod = new WebAssembly.Module(compiled.binary);
const inst = new WebAssembly.Instance(mod, { env: { memory: mem } });
const wasm = inst.exports as unknown as {
  intersectTwoPointer(a: number, al: number, b: number, bl: number, out: number): number;
  intersectGallop(a: number, al: number, b: number, bl: number, out: number): number;
  bitsetAndSimd(a: number, b: number, out: number, words: number): number;
  bm25Accumulate(d: number, tf: number, dl: number, sc: number, len: number, idf: number, k1: number, a: number, b: number): void;
  hammingScan64(h: number, n: number, lo: number, hi: number, maxD: number, out: number): number;
  batchFnv1a32(bytes: number, offs: number, n: number, out: number): void;
  csrPageRank(o: number, t: number, r: number, nr: number, n: number, d: number, it: number, tol: number): number;
  csrBrandes(o: number, t: number, bc: number, sc: number, n: number): void;
};

function align64(x: number): number { return (x + 63) & ~63; }

function lcg(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function medianMs(iters: number, fn: () => number, rounds = 9): number {
  let acc = 0;
  for (let i = 0; i < Math.min(iters, 5); i++) acc += fn();
  const samples: number[] = [];
  for (let r = 0; r < rounds; r++) {
    const t0 = performance.now();
    for (let i = 0; i < iters; i++) acc += fn();
    samples.push((performance.now() - t0) / iters);
  }
  if (acc === -123456.789) console.log(acc);
  samples.sort((a, b) => a - b);
  return samples[Math.floor(rounds / 2)];
}

// ==================== 1. Posting Intersection & SIMD Bitset ====================
console.log('=== Domain 1: Posting-List Intersection & Bitset AND (OptJS vs WASM) ===');

function jsIntersectTwoPointer(a: Uint32Array, b: Uint32Array, out: Uint32Array): number {
  let i = 0, j = 0, k = 0;
  const al = a.length, bl = b.length;
  while (i < al && j < bl) {
    const va = a[i], vb = b[j];
    if (va === vb) { out[k++] = va; i++; j++; }
    else if (va < vb) i++;
    else j++;
  }
  return k;
}

function jsIntersectGallop(a: Uint32Array, b: Uint32Array, out: Uint32Array): number {
  let j = 0, k = 0;
  const al = a.length, bl = b.length;
  for (let i = 0; i < al; i++) {
    const target = a[i];
    if (j >= bl) break;
    let cur = b[j];
    if (cur < target) {
      let step = 1;
      let hi = j + step;
      while (hi < bl && b[hi] < target) { j = hi; step <<= 1; hi = j + step; }
      let lo = j + 1;
      if (hi >= bl) hi = bl - 1;
      while (lo <= hi) {
        const mid = (lo + hi) >>> 1;
        if (b[mid] < target) lo = mid + 1;
        else hi = mid - 1;
      }
      j = lo;
      if (j >= bl) break;
      cur = b[j];
    }
    if (cur === target) { out[k++] = target; j++; }
  }
  return k;
}

for (const [label, nA, nB, universe, mode] of [
  ['Balanced  5K ∩  5K', 5000, 5000, 20000, 'two'],
  ['Balanced 20K ∩ 20K', 20000, 20000, 80000, 'two'],
  ['Balanced 50K ∩ 50K', 50000, 50000, 200000, 'two'],
  ['Unbal    50 ∩ 50K ', 50, 50000, 200000, 'gallop'],
  ['Unbal   500 ∩ 50K ', 500, 50000, 200000, 'gallop'],
] as Array<[string, number, number, number, 'two' | 'gallop']>) {
  const rand = lcg(nA * 17 + nB);
  const makeSorted = (n: number): Uint32Array => {
    const s = new Set<number>();
    while (s.size < n) s.add(Math.floor(rand() * universe));
    return Uint32Array.from(s).sort();
  };
  const a = makeSorted(nA);
  const b = makeSorted(nB);
  const jsOut = new Uint32Array(Math.min(nA, nB));
  const aOff = 64, bOff = align64(aOff + nA * 4), oOff = align64(bOff + nB * 4);
  const wa = new Uint32Array(mem.buffer, aOff, nA);
  const wb = new Uint32Array(mem.buffer, bOff, nB);
  wa.set(a); wb.set(b);

  const refCount = mode === 'two' ? jsIntersectTwoPointer(a, b, jsOut) : jsIntersectGallop(a, b, jsOut);
  const wasmCount = mode === 'two'
    ? wasm.intersectTwoPointer(aOff, nA, bOff, nB, oOff)
    : wasm.intersectGallop(aOff, nA, bOff, nB, oOff);
  if (refCount !== wasmCount) throw new Error(`Intersect mismatch ${label}: ${refCount} vs ${wasmCount}`);

  const iters = nB >= 50000 ? 100 : 300;
  const jsMs = medianMs(iters, () => mode === 'two' ? jsIntersectTwoPointer(a, b, jsOut) : jsIntersectGallop(a, b, jsOut));
  const wasmResMs = medianMs(iters, () => mode === 'two'
    ? wasm.intersectTwoPointer(aOff, nA, bOff, nB, oOff)
    : wasm.intersectGallop(aOff, nA, bOff, nB, oOff));
  const wasmCopyMs = medianMs(iters, () => {
    wa.set(a); wb.set(b);
    return mode === 'two'
      ? wasm.intersectTwoPointer(aOff, nA, bOff, nB, oOff)
      : wasm.intersectGallop(aOff, nA, bOff, nB, oOff);
  });
  console.log(
    `${label} (hits=${String(refCount).padStart(5)}) | OptJS=${jsMs.toFixed(4)}ms | ` +
    `WASM-Res=${wasmResMs.toFixed(4)}ms (${(jsMs / wasmResMs).toFixed(2)}x) | ` +
    `WASM-Copy=${wasmCopyMs.toFixed(4)}ms (${(jsMs / wasmCopyMs).toFixed(2)}x)`
  );
}

// Bitset AND
function jsBitsetAnd(a: Uint32Array, b: Uint32Array, out: Uint32Array): number {
  let count = 0;
  for (let i = 0; i < a.length; i++) {
    let w = a[i] & b[i];
    out[i] = w;
    w = w - ((w >>> 1) & 0x55555555);
    w = (w & 0x33333333) + ((w >>> 2) & 0x33333333);
    count += (((w + (w >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
  }
  return count;
}

for (const numDocs of [16384, 131072, 524288]) {
  const words = numDocs >>> 5;
  const rand = lcg(numDocs);
  const a = new Uint32Array(words);
  const b = new Uint32Array(words);
  const jsOut = new Uint32Array(words);
  for (let i = 0; i < words; i++) { a[i] = (rand() * 0xffffffff) >>> 0; b[i] = (rand() * 0xffffffff) >>> 0; }
  const aOff = 64, bOff = align64(aOff + words * 4), oOff = align64(bOff + words * 4);
  new Uint32Array(mem.buffer, aOff, words).set(a);
  new Uint32Array(mem.buffer, bOff, words).set(b);
  const rJs = jsBitsetAnd(a, b, jsOut);
  const rWasm = wasm.bitsetAndSimd(aOff, bOff, oOff, words);
  if (rJs !== rWasm) throw new Error(`Bitset mismatch: ${rJs} vs ${rWasm}`);
  const iters = numDocs >= 500000 ? 100 : 400;
  const jsMs = medianMs(iters, () => jsBitsetAnd(a, b, jsOut));
  const wasmMs = medianMs(iters, () => wasm.bitsetAndSimd(aOff, bOff, oOff, words));
  console.log(
    `Bitset AND ${String(numDocs).padStart(6)} docs (${String(words).padStart(5)} u32) | OptJS=${jsMs.toFixed(4)}ms | ` +
    `WASM-SIMD-Res=${wasmMs.toFixed(4)}ms (${(jsMs / wasmMs).toFixed(2)}x)`
  );
}

// ==================== 2. BM25 Batch Scoring ====================
console.log('\n=== Domain 2: BM25 Batch Scoring (5 query terms, OptJS vs WASM) ===');
for (const [numDocs, postLen] of [[10000, 2000], [50000, 10000], [100000, 25000]]) {
  const rand = lcg(numDocs + postLen);
  const docLens = new Uint32Array(numDocs);
  for (let i = 0; i < numDocs; i++) docLens[i] = 20 + Math.floor(rand() * 300);
  const postings = Array.from({ length: 5 }, () => {
    const ids = new Uint32Array(postLen);
    const tfs = new Uint16Array(postLen);
    for (let i = 0; i < postLen; i++) {
      ids[i] = Math.floor(rand() * numDocs);
      tfs[i] = 1 + Math.floor(rand() * 10);
    }
    return { ids, tfs, idf: 1.5 + rand() * 3 };
  });
  const jsScores = new Float32Array(numDocs);
  const k1 = 1.2, b = 0.75, avgDl = 170;
  const k1OneMinusB = k1 * (1 - b);
  const k1BOverAvg = (k1 * b) / avgDl;

  const dlOff = 64;
  const scOff = align64(dlOff + numDocs * 4);
  const idOff = align64(scOff + numDocs * 4);
  const tfOff = align64(idOff + postLen * 4);
  new Uint32Array(mem.buffer, dlOff, numDocs).set(docLens);
  const wScores = new Float32Array(mem.buffer, scOff, numDocs);
  const wIds = new Uint32Array(mem.buffer, idOff, postLen);
  const wTfs = new Uint16Array(mem.buffer, tfOff, postLen);

  // Resident postings layout
  const resIdsOffs: number[] = [];
  const resTfsOffs: number[] = [];
  let cursor = align64(tfOff + postLen * 2);
  for (const p of postings) {
    resIdsOffs.push(cursor);
    new Uint32Array(mem.buffer, cursor, postLen).set(p.ids);
    cursor = align64(cursor + postLen * 4);
    resTfsOffs.push(cursor);
    new Uint16Array(mem.buffer, cursor, postLen).set(p.tfs);
    cursor = align64(cursor + postLen * 2);
  }

  const iters = postLen >= 25000 ? 40 : 120;
  const jsMs = medianMs(iters, () => {
    jsScores.fill(0);
    for (let t = 0; t < 5; t++) {
      const p = postings[t];
      const ids = p.ids, tfs = p.tfs;
      const idfK = p.idf * (k1 + 1);
      for (let i = 0; i < postLen; i++) {
        const d = ids[i];
        const tf = tfs[i];
        jsScores[d] += (idfK * tf) / (tf + k1OneMinusB + k1BOverAvg * docLens[d]);
      }
    }
    return jsScores[0];
  });
  const wasmResMs = medianMs(iters, () => {
    wScores.fill(0);
    for (let t = 0; t < 5; t++) {
      wasm.bm25Accumulate(resIdsOffs[t], resTfsOffs[t], dlOff, scOff, postLen, postings[t].idf, k1, k1OneMinusB, k1BOverAvg);
    }
    return wScores[0];
  });
  const wasmCopyMs = medianMs(iters, () => {
    wScores.fill(0);
    for (let t = 0; t < 5; t++) {
      wIds.set(postings[t].ids);
      wTfs.set(postings[t].tfs);
      wasm.bm25Accumulate(idOff, tfOff, dlOff, scOff, postLen, postings[t].idf, k1, k1OneMinusB, k1BOverAvg);
    }
    return wScores[0];
  });
  console.log(
    `BM25 docs=${String(numDocs).padStart(6)} post=${String(postLen).padStart(5)}x5 | OptJS=${jsMs.toFixed(4)}ms | ` +
    `WASM-Res=${wasmResMs.toFixed(4)}ms (${(jsMs / wasmResMs).toFixed(2)}x) | ` +
    `WASM-Copy=${wasmCopyMs.toFixed(4)}ms (${(jsMs / wasmCopyMs).toFixed(2)}x)`
  );
}

// ==================== 3. Hashing & 64-bit Hamming Scan ====================
console.log('\n=== Domain 3: Hashing (FNV-1a) & 64-bit SimHash Hamming Scan (OptJS vs WASM) ===');

function jsHammingScan64(hashesU32: Uint32Array, count: number, qLo: number, qHi: number, maxDist: number, out: Uint32Array): number {
  let hits = 0;
  for (let i = 0; i < count; i++) {
    let x = (hashesU32[i * 2] ^ qLo) >>> 0;
    x = x - ((x >>> 1) & 0x55555555);
    x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
    let d = (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
    if (d <= maxDist) {
      let y = (hashesU32[i * 2 + 1] ^ qHi) >>> 0;
      y = y - ((y >>> 1) & 0x55555555);
      y = (y & 0x33333333) + ((y >>> 2) & 0x33333333);
      d += (((y + (y >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
      if (d <= maxDist) out[hits++] = i;
    }
  }
  return hits;
}

for (const count of [1000, 10000, 100000]) {
  const rand = lcg(count * 13);
  const hashesU32 = new Uint32Array(count * 2);
  for (let i = 0; i < count * 2; i++) hashesU32[i] = (rand() * 0xffffffff) >>> 0;
  const qLo = hashesU32[0] ^ 0x3;
  const qHi = hashesU32[1] ^ 0x4;
  const jsOut = new Uint32Array(count);

  const hOff = 64, oOff = align64(hOff + count * 8);
  const wHashes = new Uint32Array(mem.buffer, hOff, count * 2);
  wHashes.set(hashesU32);
  const rJs = jsHammingScan64(hashesU32, count, qLo, qHi, 10, jsOut);
  const rWasm = wasm.hammingScan64(hOff, count, qLo, qHi, 10, oOff);
  if (rJs !== rWasm) throw new Error(`Hamming mismatch: ${rJs} vs ${rWasm}`);

  const iters = count >= 100000 ? 50 : 300;
  const jsMs = medianMs(iters, () => jsHammingScan64(hashesU32, count, qLo, qHi, 10, jsOut));
  const wasmResMs = medianMs(iters, () => wasm.hammingScan64(hOff, count, qLo, qHi, 10, oOff));
  const wasmCopyMs = medianMs(iters, () => { wHashes.set(hashesU32); return wasm.hammingScan64(hOff, count, qLo, qHi, 10, oOff); });
  console.log(
    `Hamming64 N=${String(count).padStart(6)} (hits=${rJs}) | OptJS-SWAR=${jsMs.toFixed(4)}ms | ` +
    `WASM-Res=${wasmResMs.toFixed(4)}ms (${(jsMs / wasmResMs).toFixed(2)}x) | ` +
    `WASM-Copy=${wasmCopyMs.toFixed(4)}ms (${(jsMs / wasmCopyMs).toFixed(2)}x)`
  );
}

// Batch FNV-1a (10,000 strings of ~64 bytes)
{
  const count = 10000, strLen = 64;
  const bytes = new Uint8Array(count * strLen);
  const offsets = new Uint32Array(count + 1);
  for (let i = 0; i < bytes.length; i++) bytes[i] = 97 + (i % 26);
  for (let i = 0; i <= count; i++) offsets[i] = i * strLen;
  const jsOut = new Uint32Array(count);

  const bOff = 64, offOff = align64(bOff + bytes.length), outOff = align64(offOff + (count + 1) * 4);
  const wBytes = new Uint8Array(mem.buffer, bOff, bytes.length);
  const wOffs = new Uint32Array(mem.buffer, offOff, count + 1);
  wBytes.set(bytes); wOffs.set(offsets);

  const jsFnv = (): number => {
    for (let i = 0; i < count; i++) {
      let hash = 2166136261;
      const s = offsets[i], e = offsets[i + 1];
      for (let p = s; p < e; p++) {
        hash ^= bytes[p];
        hash = Math.imul(hash, 16777619);
      }
      jsOut[i] = hash >>> 0;
    }
    return jsOut[0];
  };
  const jsMs = medianMs(50, jsFnv);
  const wasmResMs = medianMs(50, () => { wasm.batchFnv1a32(bOff, offOff, count, outOff); return new Uint32Array(mem.buffer, outOff, 1)[0]; });
  const wasmCopyMs = medianMs(50, () => {
    wBytes.set(bytes); wOffs.set(offsets);
    wasm.batchFnv1a32(bOff, offOff, count, outOff);
    return new Uint32Array(mem.buffer, outOff, 1)[0];
  });
  console.log(
    `FNV-1a 10000x64B         | OptJS=${jsMs.toFixed(4)}ms | ` +
    `WASM-Res=${wasmResMs.toFixed(4)}ms (${(jsMs / wasmResMs).toFixed(2)}x) | ` +
    `WASM-Copy=${wasmCopyMs.toFixed(4)}ms (${(jsMs / wasmCopyMs).toFixed(2)}x)`
  );
}

// ==================== 4. CSR PageRank & Brandes Betweenness ====================
console.log('\n=== Domain 4: CSR Graph Traversal — PageRank & Brandes (OptJS CSR vs WASM CSR) ===');

function buildRandomCSR(V: number, E: number, undirected = false): { offsets: Int32Array; targets: Int32Array } {
  const rand = lcg(V * 29 + E);
  const adj: number[][] = Array.from({ length: V }, () => []);
  for (let i = 0; i < E; i++) {
    const u = Math.floor(rand() * V);
    const v = Math.floor(rand() * V);
    if (u === v) continue;
    adj[u].push(v);
    if (undirected) adj[v].push(u);
  }
  const offsets = new Int32Array(V + 1);
  let total = 0;
  for (let u = 0; u < V; u++) {
    offsets[u] = total;
    total += adj[u].length;
  }
  offsets[V] = total;
  const targets = new Int32Array(total);
  let pos = 0;
  for (let u = 0; u < V; u++) {
    for (const v of adj[u]) targets[pos++] = v;
  }
  return { offsets, targets };
}

function jsCsrPageRank(offsets: Int32Array, targets: Int32Array, V: number, damping = 0.85, maxIter = 50, tol = 1e-6): { ranks: Float64Array; iters: number } {
  const invN = 1 / V;
  const baseScore = (1 - damping) * invN;
  let ranks = new Float64Array(V);
  let next = new Float64Array(V);
  ranks.fill(invN);
  let iter = 0;
  for (; iter < maxIter; iter++) {
    next.fill(baseScore);
    let danglingSum = 0;
    for (let u = 0; u < V; u++) {
      const start = offsets[u], end = offsets[u + 1];
      const deg = end - start;
      const ru = ranks[u];
      if (deg === 0) {
        danglingSum += ru;
      } else {
        const contrib = (damping * ru) / deg;
        for (let e = start; e < end; e++) next[targets[e]] += contrib;
      }
    }
    const dc = damping * danglingSum * invN;
    let diff = 0;
    for (let i = 0; i < V; i++) {
      const vn = next[i] + dc;
      next[i] = vn;
      diff += Math.abs(vn - ranks[i]);
    }
    const tmp = ranks; ranks = next; next = tmp;
    if (diff < tol) { iter++; break; }
  }
  return { ranks, iters: iter };
}

for (const [V, E] of [[500, 5000], [2000, 20000], [10000, 100000], [50000, 500000]]) {
  const { offsets, targets } = buildRandomCSR(V, E, false);
  const oOff = 64;
  const tOff = align64(oOff + (V + 1) * 4);
  const rOff = align64(tOff + targets.length * 4);
  const nrOff = align64(rOff + V * 8);
  const wOff = new Int32Array(mem.buffer, oOff, V + 1);
  const wTgt = new Int32Array(mem.buffer, tOff, targets.length);
  const wRanks = new Float64Array(mem.buffer, rOff, V);
  wOff.set(offsets); wTgt.set(targets);

  const jsRes = jsCsrPageRank(offsets, targets, V, 0.85, 50, 1e-6);
  const wIters = wasm.csrPageRank(oOff, tOff, rOff, nrOff, V, 0.85, 50, 1e-6);
  let maxErr = 0;
  for (let i = 0; i < V; i++) maxErr = Math.max(maxErr, Math.abs(jsRes.ranks[i] - wRanks[i]));

  const iters = V >= 50000 ? 5 : V >= 10000 ? 15 : 50;
  const jsMs = medianMs(iters, () => jsCsrPageRank(offsets, targets, V, 0.85, 50, 1e-6).ranks[0]);
  const wasmCopyMs = medianMs(iters, () => {
    wOff.set(offsets); wTgt.set(targets);
    wasm.csrPageRank(oOff, tOff, rOff, nrOff, V, 0.85, 50, 1e-6);
    return wRanks[0];
  });
  const wasmResMs = medianMs(iters, () => {
    wasm.csrPageRank(oOff, tOff, rOff, nrOff, V, 0.85, 50, 1e-6);
    return wRanks[0];
  });
  console.log(
    `PageRank V=${String(V).padStart(5)} E=${String(E).padStart(6)} (it=${wIters}) | OptJS=${jsMs.toFixed(3)}ms | ` +
    `WASM-Copy=${wasmCopyMs.toFixed(3)}ms (${(jsMs / wasmCopyMs).toFixed(2)}x) | ` +
    `WASM-Res=${wasmResMs.toFixed(3)}ms (${(jsMs / wasmResMs).toFixed(2)}x) | err=${maxErr.toExponential(1)}`
  );
}

// Brandes Betweenness Centrality (CSR)
function jsCsrBrandes(offsets: Int32Array, targets: Int32Array, V: number): Float64Array {
  const bc = new Float64Array(V);
  const dist = new Int32Array(V);
  const queue = new Int32Array(V);
  const stack = new Int32Array(V);
  const sigma = new Float64Array(V);
  const delta = new Float64Array(V);
  for (let s = 0; s < V; s++) {
    dist.fill(-1); sigma.fill(0); delta.fill(0);
    dist[s] = 0; sigma[s] = 1;
    queue[0] = s;
    let qHead = 0, qTail = 1, sTop = 0;
    while (qHead < qTail) {
      const v = queue[qHead++];
      stack[sTop++] = v;
      const dv = dist[v], sv = sigma[v];
      const start = offsets[v], end = offsets[v + 1];
      for (let e = start; e < end; e++) {
        const w = targets[e];
        const dw = dist[w];
        if (dw < 0) {
          dist[w] = dv + 1;
          queue[qTail++] = w;
          sigma[w] = sv;
        } else if (dw === dv + 1) {
          sigma[w] += sv;
        }
      }
    }
    while (sTop > 0) {
      const w = stack[--sTop];
      const dw = dist[w], sw = sigma[w], delW = delta[w];
      if (w !== s) bc[w] += delW;
      if (dw > 0) {
        const factor = (1 + delW) / sw;
        const targetDist = dw - 1;
        const start = offsets[w], end = offsets[w + 1];
        for (let e = start; e < end; e++) {
          const v = targets[e];
          if (dist[v] === targetDist) delta[v] += sigma[v] * factor;
        }
      }
    }
  }
  return bc;
}

for (const [V, E] of [[200, 1000], [500, 3000], [1000, 8000]]) {
  const { offsets, targets } = buildRandomCSR(V, E, true);
  const oOff = 64;
  const tOff = align64(oOff + (V + 1) * 4);
  const bcOff = align64(tOff + targets.length * 4);
  const scOff = align64(bcOff + V * 8);
  const wOff = new Int32Array(mem.buffer, oOff, V + 1);
  const wTgt = new Int32Array(mem.buffer, tOff, targets.length);
  const wBc = new Float64Array(mem.buffer, bcOff, V);
  wOff.set(offsets); wTgt.set(targets);

  const jsBc = jsCsrBrandes(offsets, targets, V);
  wasm.csrBrandes(oOff, tOff, bcOff, scOff, V);
  let maxErr = 0;
  for (let i = 0; i < V; i++) maxErr = Math.max(maxErr, Math.abs(jsBc[i] - wBc[i]));

  const iters = V >= 1000 ? 3 : V >= 500 ? 8 : 30;
  const jsMs = medianMs(iters, () => jsCsrBrandes(offsets, targets, V)[0]);
  const wasmCopyMs = medianMs(iters, () => {
    wOff.set(offsets); wTgt.set(targets);
    wasm.csrBrandes(oOff, tOff, bcOff, scOff, V);
    return wBc[0];
  });
  console.log(
    `Brandes  V=${String(V).padStart(5)} E=${String(E).padStart(6)}        | OptJS=${jsMs.toFixed(3)}ms | ` +
    `WASM-Copy=${wasmCopyMs.toFixed(3)}ms (${(jsMs / wasmCopyMs).toFixed(2)}x) | err=${maxErr.toExponential(1)}`
  );
}
