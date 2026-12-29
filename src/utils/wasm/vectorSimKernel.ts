/**
 * WebAssembly SIMD Vector Similarity Kernels & Linear-Memory Slabs
 *
 * Provides resident linear-memory Float32 and Uint8 vector slabs backed by
 * AssemblyScript SIMD kernels (`f32x4` and `u8x16 -> f32x4`), with automatic
 * fallback to already-optimized 4x-unrolled JavaScript typed-array loops below
 * the measured crossover threshold or when WebAssembly SIMD is unavailable.
 *
 * @module utils/wasm/vectorSimKernel
 */

import { vectorSimBinary } from './vectorSimBinary.js';

/** Minimum vector dimension for WASM SIMD dispatch (f32x4 / u8x16 unroll). */
export const VECTOR_WASM_MIN_DIM = 16;

/**
 * Minimum matrix element count (`count * dim`) for WASM SIMD dispatch.
 * Measured crossover from benchmarks/opt-wasm-bench.ts: at 4096 elements
 * (e.g. 32x128), resident WASM SIMD already beats optimized JS by ~3.4x,
 * while keeping tiny/low-dim stores zero-overhead on JS.
 */
export const VECTOR_WASM_MIN_ELEMENTS = 4096;

interface WasmMemoryLike {
  readonly buffer: ArrayBuffer;
}

interface WasmVectorExports {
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

interface WasmGlobal {
  Module: new (bytes: Uint8Array) => object;
  Memory: new (descriptor: { initial: number }) => WasmMemoryLike;
  Instance: new (
    module: object,
    imports?: { env: { memory: WasmMemoryLike } },
  ) => { exports: WasmVectorExports };
}

interface Float32WasmAllocation {
  matrix: Float32Array;
  norms: Float32Array;
  queryBuf: Float32Array;
  scoresBuf: Float32Array;
  exports: WasmVectorExports;
  matrixOff: number;
  normsOff: number;
  queryOff: number;
  outOff: number;
}

interface Uint8WasmAllocation {
  matrix: Uint8Array;
  norms: Float64Array;
  queryBuf: Float32Array;
  scoresBuf: Float64Array;
  exports: WasmVectorExports;
  matrixOff: number;
  normsOff: number;
  queryOff: number;
  outOff: number;
}

const WASM_PAGE_BYTES = 65536;
const SLAB_BASE_OFFSET = 64;

let cachedModule: object | null | undefined;
let wasmEnabled = true;

function getWasmGlobal(): WasmGlobal | undefined {
  return (globalThis as typeof globalThis & { WebAssembly?: WasmGlobal }).WebAssembly;
}

function decodeBase64(b64: string): Uint8Array {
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

function getCompiledModule(): object | null {
  if (cachedModule !== undefined) return cachedModule;
  const wasm = getWasmGlobal();
  if (!wasm) {
    cachedModule = null;
    return null;
  }
  try {
    cachedModule = new wasm.Module(decodeBase64(vectorSimBinary));
  } catch {
    // Hosts that disable WebAssembly or lack SIMD support cleanly fall back to JS.
    cachedModule = null;
  }
  return cachedModule;
}

function align64(n: number): number {
  return (n + 63) & ~63;
}

function allocateFloat32Wasm(dim: number, capacity: number): Float32WasmAllocation | null {
  const mod = getCompiledModule();
  const wasm = getWasmGlobal();
  if (!mod || !wasm) return null;

  const matrixOff = SLAB_BASE_OFFSET;
  const normsOff = align64(matrixOff + capacity * dim * 4);
  const queryOff = align64(normsOff + capacity * 4);
  const outOff = align64(queryOff + dim * 4);
  const totalBytes = align64(outOff + capacity * 4);
  const pages = Math.max(1, Math.ceil(totalBytes / WASM_PAGE_BYTES));

  try {
    const memory = new wasm.Memory({ initial: pages });
    const instance = new wasm.Instance(mod, { env: { memory } });
    const buf = memory.buffer;
    return {
      matrix: new Float32Array(buf, matrixOff, capacity * dim),
      norms: new Float32Array(buf, normsOff, capacity),
      queryBuf: new Float32Array(buf, queryOff, dim),
      scoresBuf: new Float32Array(buf, outOff, capacity),
      exports: instance.exports,
      matrixOff,
      normsOff,
      queryOff,
      outOff,
    };
  } catch {
    return null;
  }
}

function allocateUint8Wasm(dim: number, capacity: number): Uint8WasmAllocation | null {
  const mod = getCompiledModule();
  const wasm = getWasmGlobal();
  if (!mod || !wasm) return null;

  const matrixOff = SLAB_BASE_OFFSET;
  const normsOff = align64(matrixOff + capacity * dim);
  const queryOff = align64(normsOff + capacity * 8);
  const outOff = align64(queryOff + dim * 4);
  const totalBytes = align64(outOff + capacity * 8);
  const pages = Math.max(1, Math.ceil(totalBytes / WASM_PAGE_BYTES));

  try {
    const memory = new wasm.Memory({ initial: pages });
    const instance = new wasm.Instance(mod, { env: { memory } });
    const buf = memory.buffer;
    return {
      matrix: new Uint8Array(buf, matrixOff, capacity * dim),
      norms: new Float64Array(buf, normsOff, capacity),
      queryBuf: new Float32Array(buf, queryOff, dim),
      scoresBuf: new Float64Array(buf, outOff, capacity),
      exports: instance.exports,
      matrixOff,
      normsOff,
      queryOff,
      outOff,
    };
  } catch {
    return null;
  }
}

/**
 * Check whether the embedded SIMD WebAssembly vector similarity module
 * compiled successfully in the current runtime.
 *
 * @returns True if WASM SIMD is supported and ready to instantiate
 */
export function isVectorWasmAvailable(): boolean {
  return getCompiledModule() !== null;
}

/**
 * Check whether WASM SIMD acceleration is currently enabled for vector slabs.
 *
 * @returns True when WASM dispatch is enabled
 */
export function isVectorWasmEnabled(): boolean {
  return wasmEnabled;
}

/**
 * Enable or disable WASM SIMD dispatch for vector similarity slabs.
 * Useful for benchmarking and unit tests exercising the JS fallback path.
 *
 * @param enabled - Whether to allow WASM SIMD execution
 */
export function setVectorWasmEnabled(enabled: boolean): void {
  wasmEnabled = enabled;
}

/**
 * Contiguous Float32 vector slab with precomputed L2 norms and optional
 * resident WebAssembly linear-memory backing for zero-copy SIMD batch cosine.
 *
 * Below `VECTOR_WASM_MIN_ELEMENTS` (or when WASM is unavailable/disabled),
 * stores vectors in standard JS typed arrays and executes a 4x-unrolled
 * scalar loop. Above crossover, promotes the slab into a `WebAssembly.Memory`
 * so subsequent searches copy only the query vector (O(D)) and execute
 * 4x-unrolled `f32x4` SIMD with zero matrix copies.
 */
export class Float32VectorSlab {
  /** Vector dimension for every row in this slab. */
  readonly dim: number;
  /** Current number of active rows in `[0, capacity]`. */
  count = 0;
  /** Allocated row capacity. */
  capacity: number;

  /** Contiguous `capacity * dim` Float32 vector matrix. */
  matrix: Float32Array;
  /** Precomputed Float32 L2 norm for each row. */
  norms: Float32Array;
  /** Reusable query scratch buffer (length `dim`). */
  queryBuf: Float32Array;
  /** Reusable output similarity scores buffer (length `capacity`). */
  scoresBuf: Float32Array;

  private wasmExports: WasmVectorExports | null = null;
  private matrixOff = 0;
  private normsOff = 0;
  private queryOff = 0;
  private outOff = 0;

  /**
   * Create a new Float32 vector slab.
   *
   * @param dim - Fixed vector dimension
   * @param initialCapacity - Initial row capacity (minimum 4)
   * @param useWasm - Whether to back directly with WASM linear memory if available
   */
  constructor(dim: number, initialCapacity: number, useWasm = false) {
    this.dim = dim;
    this.capacity = Math.max(4, initialCapacity);

    const alloc = useWasm && wasmEnabled ? allocateFloat32Wasm(dim, this.capacity) : null;
    if (alloc) {
      this.matrix = alloc.matrix;
      this.norms = alloc.norms;
      this.queryBuf = alloc.queryBuf;
      this.scoresBuf = alloc.scoresBuf;
      this.wasmExports = alloc.exports;
      this.matrixOff = alloc.matrixOff;
      this.normsOff = alloc.normsOff;
      this.queryOff = alloc.queryOff;
      this.outOff = alloc.outOff;
    } else {
      this.matrix = new Float32Array(this.capacity * dim);
      this.norms = new Float32Array(this.capacity);
      this.queryBuf = new Float32Array(dim);
      this.scoresBuf = new Float32Array(this.capacity);
    }
  }

  /**
   * Whether this slab is currently resident in WebAssembly linear memory.
   *
   * @returns True if backed by a live WASM instance
   */
  isWasmResident(): boolean {
    return this.wasmExports !== null;
  }

  /**
   * Ensure the slab has room for at least `minCapacity` rows, growing
   * geometrically (2x) and preserving WASM residency if already promoted.
   *
   * @param minCapacity - Minimum required row capacity
   */
  ensureCapacity(minCapacity: number): void {
    if (minCapacity <= this.capacity) return;
    let nextCap = this.capacity;
    while (nextCap < minCapacity) nextCap *= 2;
    this.reallocate(nextCap, this.wasmExports !== null);
  }

  /**
   * Write a vector into `slot`, computing and caching its Float32 L2 norm.
   * Returns true if a finite input overflowed or underflowed Float32 squared-norm
   * range so callers can fall back to Float64 if needed.
   *
   * @param slot - Target row index
   * @param vector - Source vector of length `dim`
   * @returns True if the vector had a Float32 range overflow/underflow issue
   */
  setRow(slot: number, vector: ArrayLike<number>): boolean {
    const dim = this.dim;
    const base = slot * dim;
    const mat = this.matrix;
    let normSq32 = 0;
    let normSq64 = 0;
    for (let i = 0; i < dim; i++) {
      const v = vector[i];
      normSq64 += v * v;
      const f = Math.fround(v);
      mat[base + i] = f;
      normSq32 += f * f;
    }
    this.norms[slot] = Math.fround(Math.sqrt(normSq32));
    if (slot >= this.count) this.count = slot + 1;
    return Number.isFinite(normSq64) && normSq64 > 0 && (normSq32 === 0 || !Number.isFinite(normSq32));
  }

  /**
   * Promote the slab into WebAssembly linear memory if it is not already
   * resident and WASM SIMD is enabled and available.
   *
   * @returns True if the slab is now WASM-resident
   */
  promoteToWasm(): boolean {
    if (this.wasmExports !== null) return true;
    if (!wasmEnabled) return false;
    return this.reallocate(this.capacity, true);
  }

  /**
   * Compute cosine similarity between `query` and all `count` rows, writing
   * results into `this.scoresBuf` with zero allocations.
   *
   * @param query - Query vector of length `dim`
   * @param clamp - Whether to clamp finite scores to `[-1, 1]`
   * @returns View of `scoresBuf` containing scores for rows `0..count-1`
   */
  batchCosine(query: ArrayLike<number>, clamp: boolean): Float32Array {
    const dim = this.dim;
    const count = this.count;
    const shouldUseWasm =
      wasmEnabled &&
      dim >= VECTOR_WASM_MIN_DIM &&
      count * dim >= VECTOR_WASM_MIN_ELEMENTS;
    const useWasmNow = shouldUseWasm && (this.wasmExports !== null || this.promoteToWasm());

    const qBuf = this.queryBuf;
    let qNormSq = 0;
    for (let i = 0; i < dim; i++) {
      const f = Math.fround(query[i]);
      qBuf[i] = f;
      qNormSq += f * f;
    }
    const qNorm = Math.fround(Math.sqrt(qNormSq));

    if (useWasmNow) {
      this.wasmExports!.batchCosineF32(
        this.matrixOff,
        this.normsOff,
        this.queryOff,
        this.outOff,
        count,
        dim,
        qNorm,
        clamp ? 1 : 0,
      );
      return this.scoresBuf;
    }

    // Optimized JS fallback: flat Float32Array, precomputed norms, 4x unrolled dot.
    const scores = this.scoresBuf;
    if (qNorm === 0) {
      scores.fill(0, 0, count);
      return scores;
    }

    const mat = this.matrix;
    const norms = this.norms;
    const unrollEnd = dim & ~3;

    for (let row = 0; row < count; row++) {
      const denom = qNorm * norms[row];
      if (denom === 0) {
        scores[row] = 0;
        continue;
      }
      const base = row * dim;
      let d0 = 0;
      let d1 = 0;
      let d2 = 0;
      let d3 = 0;
      let i = 0;
      for (; i < unrollEnd; i += 4) {
        d0 += mat[base + i] * qBuf[i];
        d1 += mat[base + i + 1] * qBuf[i + 1];
        d2 += mat[base + i + 2] * qBuf[i + 2];
        d3 += mat[base + i + 3] * qBuf[i + 3];
      }
      let dot = d0 + d1 + d2 + d3;
      for (; i < dim; i++) {
        dot += mat[base + i] * qBuf[i];
      }
      let sim = dot / denom;
      if (clamp) {
        if (sim > 1) sim = 1;
        else if (sim < -1) sim = -1;
      }
      scores[row] = sim;
    }
    return scores;
  }

  private reallocate(nextCapacity: number, wantWasm: boolean): boolean {
    const oldMatrix = this.matrix;
    const oldNorms = this.norms;
    const activeElements = this.count * this.dim;
    const activeRows = this.count;

    const alloc = wantWasm && wasmEnabled ? allocateFloat32Wasm(this.dim, nextCapacity) : null;
    if (alloc) {
      if (activeElements > 0) {
        alloc.matrix.set(oldMatrix.subarray(0, activeElements));
        alloc.norms.set(oldNorms.subarray(0, activeRows));
      }
      this.matrix = alloc.matrix;
      this.norms = alloc.norms;
      this.queryBuf = alloc.queryBuf;
      this.scoresBuf = alloc.scoresBuf;
      this.wasmExports = alloc.exports;
      this.matrixOff = alloc.matrixOff;
      this.normsOff = alloc.normsOff;
      this.queryOff = alloc.queryOff;
      this.outOff = alloc.outOff;
      this.capacity = nextCapacity;
      return true;
    }

    const nextMatrix = new Float32Array(nextCapacity * this.dim);
    const nextNorms = new Float32Array(nextCapacity);
    if (activeElements > 0) {
      nextMatrix.set(oldMatrix.subarray(0, activeElements));
      nextNorms.set(oldNorms.subarray(0, activeRows));
    }
    this.matrix = nextMatrix;
    this.norms = nextNorms;
    this.queryBuf = new Float32Array(this.dim);
    this.scoresBuf = new Float32Array(nextCapacity);
    this.wasmExports = null;
    this.capacity = nextCapacity;
    return false;
  }
}

/**
 * Contiguous Uint8 quantized vector slab with precomputed reconstructed L2 norms
 * and optional resident WebAssembly linear-memory backing for asymmetric
 * `f32 query × u8 matrix` SIMD cosine similarity.
 */
export class Uint8QuantizedSlab {
  /** Vector dimension for every row in this slab. */
  readonly dim: number;
  /** Current number of active rows in `[0, capacity]`. */
  count = 0;
  /** Allocated row capacity. */
  capacity: number;

  /** Contiguous `capacity * dim` Uint8 quantized matrix. */
  matrix: Uint8Array;
  /** Precomputed Float64 L2 norm of each reconstructed vector (`u8 * scale + min`). */
  norms: Float64Array;
  /** Reusable Float32 query scratch buffer (length `dim`). */
  queryBuf: Float32Array;
  /** Reusable Float64 output similarity scores buffer (length `capacity`). */
  scoresBuf: Float64Array;

  private wasmExports: WasmVectorExports | null = null;
  private matrixOff = 0;
  private normsOff = 0;
  private queryOff = 0;
  private outOff = 0;

  /**
   * Create a new Uint8 quantized vector slab.
   *
   * @param dim - Fixed vector dimension
   * @param initialCapacity - Initial row capacity (minimum 4)
   * @param useWasm - Whether to back directly with WASM linear memory if available
   */
  constructor(dim: number, initialCapacity: number, useWasm = false) {
    this.dim = dim;
    this.capacity = Math.max(4, initialCapacity);

    const alloc = useWasm && wasmEnabled ? allocateUint8Wasm(dim, this.capacity) : null;
    if (alloc) {
      this.matrix = alloc.matrix;
      this.norms = alloc.norms;
      this.queryBuf = alloc.queryBuf;
      this.scoresBuf = alloc.scoresBuf;
      this.wasmExports = alloc.exports;
      this.matrixOff = alloc.matrixOff;
      this.normsOff = alloc.normsOff;
      this.queryOff = alloc.queryOff;
      this.outOff = alloc.outOff;
    } else {
      this.matrix = new Uint8Array(this.capacity * dim);
      this.norms = new Float64Array(this.capacity);
      this.queryBuf = new Float32Array(dim);
      this.scoresBuf = new Float64Array(this.capacity);
    }
  }

  /**
   * Whether this slab is currently resident in WebAssembly linear memory.
   *
   * @returns True if backed by a live WASM instance
   */
  isWasmResident(): boolean {
    return this.wasmExports !== null;
  }

  /**
   * Ensure the slab has room for at least `minCapacity` rows.
   *
   * @param minCapacity - Minimum required row capacity
   */
  ensureCapacity(minCapacity: number): void {
    if (minCapacity <= this.capacity) return;
    let nextCap = this.capacity;
    while (nextCap < minCapacity) nextCap *= 2;
    this.reallocate(nextCap, this.wasmExports !== null);
  }

  /**
   * Store a quantized Uint8 row and precompute the L2 norm of its
   * reconstructed Float32 vector (`u8 * scale + min`).
   *
   * @param slot - Target row index
   * @param quantized - Quantized Uint8 vector of length `dim`
   * @param scale - Quantization scale factor
   * @param min - Quantization minimum offset
   */
  setRow(slot: number, quantized: Uint8Array, scale: number, min: number): void {
    const dim = this.dim;
    const base = slot * dim;
    const mat = this.matrix;
    let normSq = 0;
    for (let i = 0; i < dim; i++) {
      const code = quantized[i];
      mat[base + i] = code;
      const recon = code * scale + min;
      normSq += recon * recon;
    }
    this.norms[slot] = Math.sqrt(normSq);
    if (slot >= this.count) this.count = slot + 1;
  }

  /**
   * Promote the slab into WebAssembly linear memory if not already resident.
   *
   * @returns True if the slab is now WASM-resident
   */
  promoteToWasm(): boolean {
    if (this.wasmExports !== null) return true;
    if (!wasmEnabled) return false;
    return this.reallocate(this.capacity, true);
  }

  /**
   * Compute asymmetric cosine similarity between a full-precision Float32 query
   * and all `count` quantized rows with zero allocations.
   *
   * @param query - Query vector of length `dim`
   * @param scale - Quantization scale factor
   * @param min - Quantization minimum offset
   * @returns View of `scoresBuf` containing scores for rows `0..count-1`
   */
  batchAsymmetricCosine(query: ArrayLike<number>, scale: number, min: number): Float64Array {
    const dim = this.dim;
    const count = this.count;
    const shouldUseWasm =
      wasmEnabled &&
      dim >= VECTOR_WASM_MIN_DIM &&
      count * dim >= VECTOR_WASM_MIN_ELEMENTS;
    const useWasmNow = shouldUseWasm && (this.wasmExports !== null || this.promoteToWasm());

    const qBuf = this.queryBuf;
    let qNormSq = 0;
    let qSum = 0;
    for (let i = 0; i < dim; i++) {
      const f = Math.fround(query[i]);
      qBuf[i] = f;
      qNormSq += f * f;
      qSum += f;
    }
    const qNorm = Math.sqrt(qNormSq);
    const minTimesQSum = min * qSum;

    if (useWasmNow) {
      this.wasmExports!.batchAsymmetricCosineU8(
        this.matrixOff,
        this.normsOff,
        this.queryOff,
        this.outOff,
        count,
        dim,
        qNorm,
        scale,
        minTimesQSum,
      );
      return this.scoresBuf;
    }

    // Optimized JS fallback: flat Uint8Array, precomputed norms, 4x unrolled dot.
    const scores = this.scoresBuf;
    if (qNorm === 0) {
      scores.fill(0, 0, count);
      return scores;
    }

    const mat = this.matrix;
    const norms = this.norms;
    const unrollEnd = dim & ~3;

    for (let row = 0; row < count; row++) {
      const denom = qNorm * norms[row];
      if (denom === 0) {
        scores[row] = 0;
        continue;
      }
      const base = row * dim;
      let d0 = 0;
      let d1 = 0;
      let d2 = 0;
      let d3 = 0;
      let i = 0;
      for (; i < unrollEnd; i += 4) {
        d0 += mat[base + i] * qBuf[i];
        d1 += mat[base + i + 1] * qBuf[i + 1];
        d2 += mat[base + i + 2] * qBuf[i + 2];
        d3 += mat[base + i + 3] * qBuf[i + 3];
      }
      let rawDot = d0 + d1 + d2 + d3;
      for (; i < dim; i++) {
        rawDot += mat[base + i] * qBuf[i];
      }
      scores[row] = (scale * rawDot + minTimesQSum) / denom;
    }
    return scores;
  }

  private reallocate(nextCapacity: number, wantWasm: boolean): boolean {
    const oldMatrix = this.matrix;
    const oldNorms = this.norms;
    const activeElements = this.count * this.dim;
    const activeRows = this.count;

    const alloc = wantWasm && wasmEnabled ? allocateUint8Wasm(this.dim, nextCapacity) : null;
    if (alloc) {
      if (activeElements > 0) {
        alloc.matrix.set(oldMatrix.subarray(0, activeElements));
        alloc.norms.set(oldNorms.subarray(0, activeRows));
      }
      this.matrix = alloc.matrix;
      this.norms = alloc.norms;
      this.queryBuf = alloc.queryBuf;
      this.scoresBuf = alloc.scoresBuf;
      this.wasmExports = alloc.exports;
      this.matrixOff = alloc.matrixOff;
      this.normsOff = alloc.normsOff;
      this.queryOff = alloc.queryOff;
      this.outOff = alloc.outOff;
      this.capacity = nextCapacity;
      return true;
    }

    const nextMatrix = new Uint8Array(nextCapacity * this.dim);
    const nextNorms = new Float64Array(nextCapacity);
    if (activeElements > 0) {
      nextMatrix.set(oldMatrix.subarray(0, activeElements));
      nextNorms.set(oldNorms.subarray(0, activeRows));
    }
    this.matrix = nextMatrix;
    this.norms = nextNorms;
    this.queryBuf = new Float32Array(this.dim);
    this.scoresBuf = new Float64Array(nextCapacity);
    this.wasmExports = null;
    this.capacity = nextCapacity;
    return false;
  }
}

/**
 * Select the top `limit` slot indices from `scores[0..count-1]` using a
 * bounded min-heap over parallel typed arrays (zero per-candidate object
 * allocations). Preserves exact tie-breaking by ascending slot/insertion order
 * and IEEE-754 NaN root semantics matching `InMemoryVectorStore.search`.
 *
 * @param scores - Score array indexed by slot `0..count-1`
 * @param count - Number of valid scores to consider
 * @param limit - Maximum number of indices to return (must be >= 1)
 * @returns Array of selected slot indices sorted best-first
 */
export function selectTopKSlots(
  scores: ArrayLike<number>,
  count: number,
  limit: number,
): number[] {
  const cap = Math.min(count, limit);
  if (cap <= 0) return [];

  const heapScores = new Float64Array(cap);
  const heapSlots = new Int32Array(cap);
  let len = 0;

  for (let slot = 0; slot < count; slot++) {
    const score = scores[slot];
    if (len < cap) {
      heapScores[len] = score;
      heapSlots[len] = slot;
      let idx = len++;
      while (idx > 0) {
        const parent = (idx - 1) >> 1;
        const ps = heapScores[parent];
        const po = heapSlots[parent];
        // Sift up if current is worse (lower score, or tied score with later order)
        if (!(score < ps || (score === ps && slot > po))) break;
        heapScores[idx] = ps;
        heapSlots[idx] = po;
        heapScores[parent] = score;
        heapSlots[parent] = slot;
        idx = parent;
      }
    } else {
      const rootScore = heapScores[0];
      const rootSlot = heapSlots[0];
      // Accept if better (higher score, or tied score with earlier order)
      if (score > rootScore || (score === rootScore && slot < rootSlot)) {
        heapScores[0] = score;
        heapSlots[0] = slot;
        let idx = 0;
        for (;;) {
          const left = idx * 2 + 1;
          const right = left + 1;
          let worst = idx;
          let ws = heapScores[worst];
          let wo = heapSlots[worst];
          if (left < len) {
            const ls = heapScores[left];
            const lo = heapSlots[left];
            if (ls < ws || (ls === ws && lo > wo)) {
              worst = left;
              ws = ls;
              wo = lo;
            }
          }
          if (right < len) {
            const rs = heapScores[right];
            const ro = heapSlots[right];
            if (rs < ws || (rs === ws && ro > wo)) {
              worst = right;
            }
          }
          if (worst === idx) break;
          const ts = heapScores[idx];
          const to = heapSlots[idx];
          heapScores[idx] = heapScores[worst];
          heapSlots[idx] = heapSlots[worst];
          heapScores[worst] = ts;
          heapSlots[worst] = to;
          idx = worst;
        }
      }
    }
  }

  const out = new Array<number>(len);
  for (let i = 0; i < len; i++) {
    out[i] = heapSlots[i];
  }
  out.sort((a, b) => scores[b] - scores[a] || a - b);
  return out;
}
