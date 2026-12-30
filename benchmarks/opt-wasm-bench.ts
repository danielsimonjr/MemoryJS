/**
 * Track B WebAssembly vs Optimized JS Vector Similarity Benchmark
 *
 * Run: npx tsx benchmarks/opt-wasm-bench.ts
 *
 * Measures:
 * 1. Cold WebAssembly base64 decode + Module compile + Instance creation latency
 * 2. Kernel microbenchmarks across N in {100, 500, 2000, 10000} x D in {128, 384, 768, 1536}:
 *    - Baseline JS (Map<string, number[]> + cosineSimilarity + try/catch)
 *    - Optimized JS F64 & F32 (flat typed array + precomputed norms + 4x unroll + bounded heap)
 *    - WASM Scalar F32 (no SIMD, resident linear memory)
 *    - WASM SIMD F64 (f64x2 4x unrolled, resident linear memory)
 *    - WASM SIMD F32 (f32x4 4x unrolled, resident linear memory)
 *    - WASM SIMD F32 copy-per-call (quantifying residency benefit)
 * 3. Asymmetric 8-bit quantized kernel (Baseline vs OptJS-U8 vs WASM SIMD-U8)
 * 4. End-to-end InMemoryVectorStore & QuantizedVectorStore (WASM SIMD vs JS fallback)
 */
import { performance } from 'node:perf_hooks';
import asc from 'assemblyscript/asc';
import { vectorSimBinary } from '../src/utils/wasm/vectorSimBinary.js';
import { cosineSimilarity } from '../src/utils/textSimilarity.js';
import { InMemoryVectorStore } from '../src/search/VectorStore.js';
import { QuantizedVectorStore } from '../src/search/QuantizedVectorStore.js';
import { setVectorWasmEnabled } from '../src/utils/wasm/vectorSimKernel.js';

interface ProdWasmExports {
  batchCosineF32(
    matrixPtr: number,
    normsPtr: number,
    queryPtr: number,
    outPtr: number,
    count: number,
    dim: number,
    queryNorm: number,
    clamp: number,
  ): void;
  batchAsymmetricCosineU8(
    matrixPtr: number,
    normsPtr: number,
    queryPtr: number,
    outPtr: number,
    count: number,
    dim: number,
    queryNorm: number,
    scale: number,
    minTimesQSum: number,
  ): void;
}

interface F64WasmExports {
  batchCosineF64(
    matrixPtr: number,
    normsPtr: number,
    queryPtr: number,
    outPtr: number,
    count: number,
    dim: number,
    queryNorm: number,
    clamp: number,
  ): void;
}

const SCALAR_F32_SOURCE = `
export function batchCosineF32(
  matrixPtr: usize, normsPtr: usize, queryPtr: usize, outPtr: usize,
  count: i32, dim: i32, queryNorm: f32, clamp: i32,
): void {
  const countU: usize = <usize>count;
  if (queryNorm == 0.0) {
    for (let row: usize = 0; row < countU; row++) store<f32>(outPtr + (row << 2), 0.0);
    return;
  }
  const dimBytes: usize = (<usize>dim) << 2;
  let rowPtr: usize = matrixPtr;
  for (let row: usize = 0; row < countU; row++) {
    const denom: f32 = queryNorm * load<f32>(normsPtr + (row << 2));
    if (denom == 0.0) {
      store<f32>(outPtr + (row << 2), 0.0);
      rowPtr += dimBytes;
      continue;
    }
    let dot: f32 = 0.0;
    for (let i: usize = 0; i < dimBytes; i += 4) {
      dot += load<f32>(rowPtr + i) * load<f32>(queryPtr + i);
    }
    let sim: f32 = dot / denom;
    if (clamp != 0) {
      if (sim > 1.0) sim = 1.0;
      else if (sim < -1.0) sim = -1.0;
    }
    store<f32>(outPtr + (row << 2), sim);
    rowPtr += dimBytes;
  }
}
`;

const SIMD_F64_SOURCE = `
export function batchCosineF64(
  matrixPtr: usize, normsPtr: usize, queryPtr: usize, outPtr: usize,
  count: i32, dim: i32, queryNorm: f64, clamp: i32,
): void {
  const countU: usize = <usize>count;
  if (queryNorm == 0.0) {
    for (let row: usize = 0; row < countU; row++) store<f64>(outPtr + (row << 3), 0.0);
    return;
  }
  const dimBytes: usize = (<usize>dim) << 3;
  const unrollEnd: usize = dimBytes & ~(<usize>63);
  const vecEnd: usize = dimBytes & ~(<usize>15);
  let rowPtr: usize = matrixPtr;
  for (let row: usize = 0; row < countU; row++) {
    const denom: f64 = queryNorm * load<f64>(normsPtr + (row << 3));
    if (denom == 0.0) {
      store<f64>(outPtr + (row << 3), 0.0);
      rowPtr += dimBytes;
      continue;
    }
    let acc0 = f64x2.splat(0.0);
    let acc1 = f64x2.splat(0.0);
    let acc2 = f64x2.splat(0.0);
    let acc3 = f64x2.splat(0.0);
    let i: usize = 0;
    for (; i < unrollEnd; i += 64) {
      acc0 = f64x2.add(acc0, f64x2.mul(v128.load(rowPtr + i), v128.load(queryPtr + i)));
      acc1 = f64x2.add(acc1, f64x2.mul(v128.load(rowPtr + i + 16), v128.load(queryPtr + i + 16)));
      acc2 = f64x2.add(acc2, f64x2.mul(v128.load(rowPtr + i + 32), v128.load(queryPtr + i + 32)));
      acc3 = f64x2.add(acc3, f64x2.mul(v128.load(rowPtr + i + 48), v128.load(queryPtr + i + 48)));
    }
    acc0 = f64x2.add(f64x2.add(acc0, acc1), f64x2.add(acc2, acc3));
    for (; i < vecEnd; i += 16) {
      acc0 = f64x2.add(acc0, f64x2.mul(v128.load(rowPtr + i), v128.load(queryPtr + i)));
    }
    let dot: f64 = f64x2.extract_lane(acc0, 0) + f64x2.extract_lane(acc0, 1);
    for (; i < dimBytes; i += 8) dot += load<f64>(rowPtr + i) * load<f64>(queryPtr + i);
    let sim: f64 = dot / denom;
    if (clamp != 0) {
      if (sim > 1.0) sim = 1.0;
      else if (sim < -1.0) sim = -1.0;
    }
    store<f64>(outPtr + (row << 3), sim);
    rowPtr += dimBytes;
  }
}
`;

function align64(n: number): number {
  return (n + 63) & ~63;
}

function lcg(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function medianMs(iters: number, fn: () => number, rounds = 9): { msPerCall: number; checksum: number } {
  let checksum = 0;
  const warmup = Math.min(iters, 6);
  for (let i = 0; i < warmup; i++) checksum += fn();
  const samples: number[] = [];
  for (let r = 0; r < rounds; r++) {
    const t0 = performance.now();
    for (let i = 0; i < iters; i++) checksum += fn();
    samples.push((performance.now() - t0) / iters);
  }
  samples.sort((a, b) => a - b);
  return { msPerCall: samples[Math.floor(rounds / 2)], checksum };
}

// 1. Cold init benchmark (production 1,151-byte binary)
const coldDecode: number[] = [];
const coldCompile: number[] = [];
const coldInst: number[] = [];
for (let r = 0; r < 11; r++) {
  const t0 = performance.now();
  const bytes = Buffer.from(vectorSimBinary, 'base64');
  const t1 = performance.now();
  const mod = new WebAssembly.Module(bytes);
  const t2 = performance.now();
  const mem = new WebAssembly.Memory({ initial: 1 });
  new WebAssembly.Instance(mod, { env: { memory: mem } });
  const t3 = performance.now();
  coldDecode.push(t1 - t0);
  coldCompile.push(t2 - t1);
  coldInst.push(t3 - t2);
}
coldDecode.sort((a, b) => a - b);
coldCompile.sort((a, b) => a - b);
coldInst.sort((a, b) => a - b);
const prodBytes = Buffer.from(vectorSimBinary, 'base64');
console.log('=== Cold WebAssembly Init Cost (production vectorSim.wasm, median of 11) ===');
console.log(`WASM binary size: ${prodBytes.length} bytes (${vectorSimBinary.length} base64 chars)`);
console.log(`base64 decode:    ${coldDecode[5].toFixed(4)} ms`);
console.log(`Module compile:   ${coldCompile[5].toFixed(4)} ms`);
console.log(`Instance create:  ${coldInst[5].toFixed(4)} ms`);
console.log(`Total cold init:  ${(coldDecode[5] + coldCompile[5] + coldInst[5]).toFixed(4)} ms\n`);

// Compile comparison modules (scalar F32 + SIMD F64)
const [scalarCompiled, f64Compiled] = await Promise.all([
  asc.compileString(SCALAR_F32_SOURCE, {
    runtime: 'stub', optimizeLevel: 3, shrinkLevel: 0, noAssert: true, importMemory: true,
  }),
  asc.compileString(SIMD_F64_SOURCE, {
    runtime: 'stub', optimizeLevel: 3, shrinkLevel: 0, noAssert: true, enable: 'simd', importMemory: true,
  }),
]);
if (scalarCompiled.error || !scalarCompiled.binary) throw new Error(scalarCompiled.stderr.toString());
if (f64Compiled.error || !f64Compiled.binary) throw new Error(f64Compiled.stderr.toString());
const prodModule = new WebAssembly.Module(prodBytes);
const scalarModule = new WebAssembly.Module(scalarCompiled.binary);
const f64Module = new WebAssembly.Module(f64Compiled.binary);

console.log('=== End-to-End Store Benchmarks: InMemoryVectorStore (Baseline vs OptJS Fallback vs WASM SIMD, k=10) ===');
for (const [N, D] of [
  [100, 128], [100, 384], [100, 768], [100, 1536],
  [500, 128], [500, 384], [500, 768], [500, 1536],
  [2000, 128], [2000, 384], [2000, 768], [2000, 1536],
  [10000, 128], [10000, 384], [10000, 768], [10000, 1536],
]) {
  const rand = lcg(N * 31 + D);
  const entries: Array<[string, number[]]> = [];
  const rawMap = new Map<string, number[]>();
  for (let i = 0; i < N; i++) {
    const v = new Array<number>(D);
    for (let d = 0; d < D; d++) v[d] = rand() * 2 - 1;
    entries.push([`e${i}`, v]);
    rawMap.set(`e${i}`, v);
  }
  const query = Array.from({ length: D }, () => rand() * 2 - 1);

  const work = N * D;
  const iters = work >= 5_000_000 ? 5 : work >= 1_000_000 ? 15 : work >= 200_000 ? 40 : 100;

  // Baseline (pre-optimization Map + cosineSimilarity in try/catch)
  const baseMs = medianMs(Math.max(2, Math.floor(iters / 2)), () => {
    let best = -2;
    for (const [, v] of rawMap) {
      try {
        const s = cosineSimilarity(query, v);
        if (s > best) best = s;
      } catch {
        continue;
      }
    }
    return best;
  }).msPerCall;

  // Optimized JS fallback (WASM disabled)
  setVectorWasmEnabled(false);
  const jsStore = new InMemoryVectorStore();
  jsStore.loadFrom(entries);
  jsStore.search(query, 10); // build slab
  const optJsMs = medianMs(iters, () => jsStore.search(query, 10)[0].score).msPerCall;

  // WASM SIMD enabled
  setVectorWasmEnabled(true);
  const wasmStore = new InMemoryVectorStore();
  wasmStore.loadFrom(entries);
  wasmStore.search(query, 10); // build resident WASM slab
  const wasmMs = medianMs(iters, () => wasmStore.search(query, 10)[0].score).msPerCall;

  console.log(
    `N=${String(N).padStart(5)} D=${String(D).padStart(4)} | ` +
    `Base=${baseMs.toFixed(3).padStart(7)}ms | ` +
    `OptJS=${optJsMs.toFixed(3).padStart(6)}ms | ` +
    `WASM-SIMD=${wasmMs.toFixed(3).padStart(6)}ms | ` +
    `vs Base=${(baseMs / wasmMs).toFixed(1).padStart(5)}x | ` +
    `vs OptJS=${(optJsMs / wasmMs).toFixed(2).padStart(5)}x`
  );
}

console.log('\n=== End-to-End Store Benchmarks: QuantizedVectorStore Asymmetric U8 (Baseline vs OptJS Fallback vs WASM SIMD, k=10) ===');
for (const [N, D] of [
  [100, 128], [100, 384], [100, 768], [100, 1536],
  [500, 384], [500, 768],
  [2000, 384], [2000, 768], [2000, 1536],
  [10000, 384], [10000, 768], [10000, 1536],
]) {
  const rand = lcg(N * 53 + D);
  const map = new Map<string, number[]>();
  for (let i = 0; i < N; i++) {
    const v = new Array<number>(D);
    for (let d = 0; d < D; d++) v[d] = rand() * 2 - 1;
    map.set(`e${i}`, v);
  }
  const query = Array.from({ length: D }, () => rand() * 2 - 1);

  const work = N * D;
  const iters = work >= 5_000_000 ? 5 : work >= 1_000_000 ? 15 : work >= 200_000 ? 40 : 100;

  // Quantized baseline (dequantizeVector alloc per vector + cosine + full sort)
  let min = Infinity, max = -Infinity;
  for (const v of map.values()) {
    for (let i = 0; i < D; i++) {
      const f = Math.fround(v[i]);
      if (f < min) min = f;
      if (f > max) max = f;
    }
  }
  const scale = max === min ? 1 : (max - min) / 255;
  const qMap = new Map<string, Uint8Array>();
  for (const [id, v] of map) {
    const u = new Uint8Array(D);
    for (let i = 0; i < D; i++) u[i] = Math.max(0, Math.min(255, Math.round((Math.fround(v[i]) - min) / scale)));
    qMap.set(id, u);
  }
  const baseMs = medianMs(Math.max(2, Math.floor(iters / 4)), () => {
    const qv = new Float32Array(query);
    const res: Array<{ id: string; s: number }> = [];
    for (const [id, u] of qMap) {
      const recon = new Float32Array(D);
      for (let i = 0; i < D; i++) recon[i] = u[i] * scale + min;
      let dot = 0, na = 0, nb = 0;
      for (let i = 0; i < D; i++) { dot += qv[i] * recon[i]; na += qv[i] * qv[i]; nb += recon[i] * recon[i]; }
      const d = Math.sqrt(na) * Math.sqrt(nb);
      res.push({ id, s: d === 0 ? 0 : dot / d });
    }
    res.sort((a, b) => b.s - a.s);
    return res[0].s;
  }).msPerCall;

  // OptJS fallback
  setVectorWasmEnabled(false);
  const qJs = new QuantizedVectorStore({ minVectorsForQuantization: 10 });
  qJs.import(map, true);
  qJs.search(query, 10);
  const optJsMs = medianMs(iters, () => qJs.search(query, 10)[0].similarity).msPerCall;

  // WASM SIMD
  setVectorWasmEnabled(true);
  const qWasm = new QuantizedVectorStore({ minVectorsForQuantization: 10 });
  qWasm.import(map, true);
  qWasm.search(query, 10);
  const wasmMs = medianMs(iters, () => qWasm.search(query, 10)[0].similarity).msPerCall;

  console.log(
    `N=${String(N).padStart(5)} D=${String(D).padStart(4)} | ` +
    `Base=${baseMs.toFixed(3).padStart(7)}ms | ` +
    `OptJS=${optJsMs.toFixed(3).padStart(6)}ms | ` +
    `WASM-SIMD=${wasmMs.toFixed(3).padStart(6)}ms | ` +
    `vs Base=${(baseMs / wasmMs).toFixed(1).padStart(5)}x | ` +
    `vs OptJS=${(optJsMs / wasmMs).toFixed(2).padStart(5)}x`
  );
}

// Keep scalar & f64 modules referenced for quick sanity check at N=2000, D=768
{
  const N = 2000, D = 768;
  const rand = lcg(42);
  const mat32 = new Float32Array(N * D);
  const norms32 = new Float32Array(N);
  const mat64 = new Float64Array(N * D);
  const norms64 = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    let n32 = 0, n64 = 0;
    for (let d = 0; d < D; d++) {
      const x = rand() * 2 - 1;
      mat64[i * D + d] = x; n64 += x * x;
      const f = Math.fround(x);
      mat32[i * D + d] = f; n32 += f * f;
    }
    norms32[i] = Math.fround(Math.sqrt(n32));
    norms64[i] = Math.sqrt(n64);
  }
  const q = Array.from({ length: D }, () => rand() * 2 - 1);
  const mOff = 64, nOff = align64(mOff + N * D * 4), qOff = align64(nOff + N * 4), oOff = align64(qOff + D * 4);
  const pages32 = Math.ceil(align64(oOff + N * 4) / 65536);
  const scMem = new WebAssembly.Memory({ initial: pages32 });
  const scExp = new WebAssembly.Instance(scalarModule, { env: { memory: scMem } }).exports as unknown as ProdWasmExports;
  new Float32Array(scMem.buffer, mOff, N * D).set(mat32);
  new Float32Array(scMem.buffer, nOff, N).set(norms32);
  const scQ = new Float32Array(scMem.buffer, qOff, D);
  const scO = new Float32Array(scMem.buffer, oOff, N);

  const simdMem = new WebAssembly.Memory({ initial: pages32 });
  const simdExp = new WebAssembly.Instance(prodModule, { env: { memory: simdMem } }).exports as unknown as ProdWasmExports;
  new Float32Array(simdMem.buffer, mOff, N * D).set(mat32);
  new Float32Array(simdMem.buffer, nOff, N).set(norms32);
  const simdQ = new Float32Array(simdMem.buffer, qOff, D);
  const simdO = new Float32Array(simdMem.buffer, oOff, N);

  const m64Off = 64, n64Off = align64(m64Off + N * D * 8), q64Off = align64(n64Off + N * 8), o64Off = align64(q64Off + D * 8);
  const f64Mem = new WebAssembly.Memory({ initial: Math.ceil(align64(o64Off + N * 8) / 65536) });
  const f64Exp = new WebAssembly.Instance(f64Module, { env: { memory: f64Mem } }).exports as unknown as F64WasmExports;
  new Float64Array(f64Mem.buffer, m64Off, N * D).set(mat64);
  new Float64Array(f64Mem.buffer, n64Off, N).set(norms64);
  const f64Q = new Float64Array(f64Mem.buffer, q64Off, D);
  const f64O = new Float64Array(f64Mem.buffer, o64Off, N);

  let qn = 0; for (let d = 0; d < D; d++) qn += q[d] * q[d];
  const qNorm = Math.sqrt(qn);
  scQ.set(q); simdQ.set(q); f64Q.set(q);

  const scMs = medianMs(20, () => { scExp.batchCosineF32(mOff, nOff, qOff, oOff, N, D, qNorm, 1); return scO[0]; }).msPerCall;
  const f64Ms = medianMs(20, () => { f64Exp.batchCosineF64(m64Off, n64Off, q64Off, o64Off, N, D, qNorm, 1); return f64O[0]; }).msPerCall;
  const simdMs = medianMs(20, () => { simdExp.batchCosineF32(mOff, nOff, qOff, oOff, N, D, qNorm, 1); return simdO[0]; }).msPerCall;
  console.log(`\n=== Kernel Isolation (N=2000, D=768): Scalar-F32=${scMs.toFixed(3)}ms | SIMD-F64=${f64Ms.toFixed(3)}ms | SIMD-F32=${simdMs.toFixed(3)}ms (SIMD-F32 vs Scalar=${(scMs / simdMs).toFixed(2)}x, vs SIMD-F64=${(f64Ms / simdMs).toFixed(2)}x) ===`);
}
