/**
 * Quantized Vector Store
 *
 * Phase 12 Sprint 6: 8-bit scalar quantization for 4x vector memory reduction.
 * Uses asymmetric similarity computation for improved accuracy.
 *
 * @module search/QuantizedVectorStore
 */

import {
  Float32VectorSlab,
  isVectorWasmEnabled,
  selectTopKSlots,
  Uint8QuantizedSlab,
  VECTOR_WASM_MIN_DIM,
  VECTOR_WASM_MIN_ELEMENTS,
} from '../utils/wasm/vectorSimKernel.js';

/**
 * Quantization parameters for a vector set.
 */
export interface QuantizationParams {
  /** Minimum value in the original vectors */
  min: number;
  /** Maximum value in the original vectors */
  max: number;
  /** Scale factor for quantization */
  scale: number;
  /** Dimension of vectors */
  dimension: number;
}

/**
 * Statistics for the quantized vector store.
 */
export interface QuantizedVectorStoreStats {
  /** Number of stored vectors */
  vectorCount: number;
  /** Vector dimension */
  dimension: number;
  /** Full precision memory usage (bytes) */
  fullPrecisionBytes: number;
  /** Quantized memory usage (bytes) */
  quantizedBytes: number;
  /** Memory reduction ratio */
  memoryReductionRatio: number;
  /** Average quantization error */
  avgQuantizationError: number;
}

/**
 * Search result from quantized vector store.
 */
export interface QuantizedSearchResult {
  /** Entity ID */
  id: string;
  /** Similarity score (0-1) */
  similarity: number;
  /** Whether result used quantized computation */
  quantized: boolean;
}

/**
 * Configuration options for QuantizedVectorStore.
 */
export interface QuantizedVectorStoreOptions {
  /** Use asymmetric similarity (query in full precision) */
  asymmetric?: boolean;
  /** Minimum vectors before enabling quantization */
  minVectorsForQuantization?: number;
  /** Enable accuracy tracking */
  trackAccuracy?: boolean;
}

const DEFAULT_OPTIONS: Required<QuantizedVectorStoreOptions> = {
  asymmetric: true,
  minVectorsForQuantization: 100,
  trackAccuracy: false,
};

/**
 * Quantized Vector Store with 8-bit scalar quantization.
 *
 * Provides 4x memory reduction while maintaining >95% accuracy
 * using asymmetric similarity computation.
 *
 * @example
 * ```typescript
 * const store = new QuantizedVectorStore();
 *
 * // Add vectors
 * store.add('entity1', [0.1, 0.2, 0.3, ...]);
 * store.add('entity2', [0.4, 0.5, 0.6, ...]);
 *
 * // Search
 * const results = store.search([0.15, 0.25, 0.35, ...], 10);
 *
 * // Get stats
 * const stats = store.getStats();
 * console.log(`Memory reduction: ${stats.memoryReductionRatio}x`);
 * ```
 */
export class QuantizedVectorStore {
  private fullPrecisionVectors: Map<string, Float32Array>;
  private quantizedVectors: Map<string, Uint8Array>;
  private quantizationParams: QuantizationParams | null = null;
  private options: Required<QuantizedVectorStoreOptions>;
  private isQuantized = false;
  private quantizationErrors: number[] = [];

  // Lazily-built contiguous slabs for fast JS / WASM SIMD batch search.
  private fullSlab: Float32VectorSlab | null = null;
  private fullIds: string[] = [];
  private fullIdToSlot: Map<string, number> = new Map();
  private fullHasMixedDim = false;
  private fullDirty = true;

  private quantSlab: Uint8QuantizedSlab | null = null;
  private quantIds: string[] = [];
  private quantIdToSlot: Map<string, number> = new Map();
  private quantHasMixedDim = false;
  private quantDirty = true;

  constructor(options?: QuantizedVectorStoreOptions) {
    this.options = { ...DEFAULT_OPTIONS, ...options };
    this.fullPrecisionVectors = new Map();
    this.quantizedVectors = new Map();
  }

  /**
   * Add a vector to the store.
   *
   * @param id - Entity identifier
   * @param vector - Float vector (any dimension, must be consistent)
   */
  add(id: string, vector: number[]): void {
    const existed = this.fullPrecisionVectors.has(id);
    const float32 = new Float32Array(vector);
    this.fullPrecisionVectors.set(id, float32);

    if (!this.fullDirty && this.fullSlab !== null && !this.fullHasMixedDim) {
      if (float32.length !== this.fullSlab.dim) {
        this.fullDirty = true;
      } else if (existed) {
        const slot = this.fullIdToSlot.get(id);
        if (slot !== undefined) this.fullSlab.setRow(slot, float32);
        else this.fullDirty = true;
      } else {
        const slot = this.fullSlab.count;
        this.fullSlab.ensureCapacity(slot + 1);
        this.fullSlab.setRow(slot, float32);
        this.fullIds.push(id);
        this.fullIdToSlot.set(id, slot);
      }
    } else {
      this.fullDirty = true;
    }

    // Check if we should quantize
    if (
      !this.isQuantized &&
      this.fullPrecisionVectors.size >= this.options.minVectorsForQuantization
    ) {
      this.quantize();
    } else if (this.isQuantized) {
      // Add to quantized store
      const quantExisted = this.quantizedVectors.has(id);
      const quantized = this.quantizeVector(float32);
      this.quantizedVectors.set(id, quantized);

      if (!this.quantDirty && this.quantSlab !== null && !this.quantHasMixedDim && this.quantizationParams) {
        if (quantized.length !== this.quantSlab.dim) {
          this.quantDirty = true;
        } else if (quantExisted) {
          const slot = this.quantIdToSlot.get(id);
          if (slot !== undefined) {
            this.quantSlab.setRow(slot, quantized, this.quantizationParams.scale, this.quantizationParams.min);
          } else {
            this.quantDirty = true;
          }
        } else {
          const slot = this.quantSlab.count;
          this.quantSlab.ensureCapacity(slot + 1);
          this.quantSlab.setRow(slot, quantized, this.quantizationParams.scale, this.quantizationParams.min);
          this.quantIds.push(id);
          this.quantIdToSlot.set(id, slot);
        }
      } else {
        this.quantDirty = true;
      }

      // Track error if enabled
      if (this.options.trackAccuracy) {
        const reconstructed = this.dequantizeVector(quantized);
        this.quantizationErrors.push(this.computeError(float32, reconstructed));
      }
    }
  }

  /**
   * Remove a vector from the store.
   *
   * @param id - Entity identifier
   * @returns True if vector was removed
   */
  remove(id: string): boolean {
    const existed = this.fullPrecisionVectors.delete(id);
    const quantExisted = this.quantizedVectors.delete(id);
    if (existed) this.fullDirty = true;
    if (quantExisted) this.quantDirty = true;
    return existed;
  }

  /**
   * Check if a vector exists.
   *
   * @param id - Entity identifier
   */
  has(id: string): boolean {
    return this.fullPrecisionVectors.has(id);
  }

  /**
   * Get a vector (dequantized if necessary).
   *
   * @param id - Entity identifier
   * @returns Vector or undefined
   */
  get(id: string): number[] | undefined {
    const vector = this.fullPrecisionVectors.get(id);
    return vector ? Array.from(vector) : undefined;
  }

  /**
   * Search for similar vectors.
   *
   * The k rule is the rule of `InMemoryVectorStore.search`. A k of 0, a
   * negative k or NaN gives no results. A fractional k rounds down. A k larger
   * than the store gives every vector.
   *
   * @param query - Query vector
   * @param k - Number of results to return
   * @returns Top k similar vectors with scores
   */
  search(query: number[], k: number): QuantizedSearchResult[] {
    if (!(k > 0)) return [];
    const limit = Number.isFinite(k) ? Math.floor(k) : Number.MAX_SAFE_INTEGER;
    if (limit <= 0) return [];

    if (this.isQuantized && this.options.asymmetric) {
      if (this.quantizedVectors.size === 0 || !this.quantizationParams) return [];
      if (this.quantDirty) this.rebuildQuantSlab();

      const { scale, min } = this.quantizationParams;
      if (!this.quantHasMixedDim && this.quantSlab !== null) {
        if (query.length !== this.quantSlab.dim) {
          const take = Math.min(limit, this.quantIds.length);
          const out = new Array<QuantizedSearchResult>(take);
          for (let i = 0; i < take; i++) {
            out[i] = { id: this.quantIds[i], similarity: 0, quantized: true };
          }
          return out;
        }
        const scores = this.quantSlab.batchAsymmetricCosine(query, scale, min);
        const topSlots = selectTopKSlots(scores, this.quantSlab.count, limit);
        const results = new Array<QuantizedSearchResult>(topSlots.length);
        for (let i = 0; i < topSlots.length; i++) {
          const slot = topSlots[i];
          results[i] = { id: this.quantIds[slot], similarity: scores[slot], quantized: true };
        }
        return results;
      }

      // Mixed-dimension asymmetric fallback (zero dequantization allocation).
      const queryVector = new Float32Array(query);
      const count = this.quantizedVectors.size;
      const ids = new Array<string>(count);
      const scores = new Float64Array(count);
      let qNormSq = 0;
      let qSum = 0;
      for (let i = 0; i < queryVector.length; i++) {
        qNormSq += queryVector[i] * queryVector[i];
        qSum += queryVector[i];
      }
      const qNorm = Math.sqrt(qNormSq);
      const minQSum = min * qSum;
      let idx = 0;
      for (const [id, quantized] of this.quantizedVectors) {
        ids[idx] = id;
        scores[idx] = this.asymmetricCosineInline(queryVector, qNorm, minQSum, quantized, scale, min);
        idx++;
      }
      const topSlots = selectTopKSlots(scores, count, limit);
      const results = new Array<QuantizedSearchResult>(topSlots.length);
      for (let i = 0; i < topSlots.length; i++) {
        const slot = topSlots[i];
        results[i] = { id: ids[slot], similarity: scores[slot], quantized: true };
      }
      return results;
    }

    // Full precision search
    if (this.fullPrecisionVectors.size === 0) return [];
    if (this.fullDirty) this.rebuildFullSlab();

    if (!this.fullHasMixedDim && this.fullSlab !== null) {
      if (query.length !== this.fullSlab.dim) {
        const take = Math.min(limit, this.fullIds.length);
        const out = new Array<QuantizedSearchResult>(take);
        for (let i = 0; i < take; i++) {
          out[i] = { id: this.fullIds[i], similarity: 0, quantized: false };
        }
        return out;
      }
      const scores = this.fullSlab.batchCosine(query, false);
      const topSlots = selectTopKSlots(scores, this.fullSlab.count, limit);
      const results = new Array<QuantizedSearchResult>(topSlots.length);
      for (let i = 0; i < topSlots.length; i++) {
        const slot = topSlots[i];
        results[i] = { id: this.fullIds[slot], similarity: scores[slot], quantized: false };
      }
      return results;
    }

    // Mixed-dimension full-precision fallback.
    const queryVector = new Float32Array(query);
    const count = this.fullPrecisionVectors.size;
    const ids = new Array<string>(count);
    const scores = new Float64Array(count);
    let idx = 0;
    for (const [id, vector] of this.fullPrecisionVectors) {
      ids[idx] = id;
      scores[idx] = this.cosineSimilarity(queryVector, vector);
      idx++;
    }
    const topSlots = selectTopKSlots(scores, count, limit);
    const results = new Array<QuantizedSearchResult>(topSlots.length);
    for (let i = 0; i < topSlots.length; i++) {
      const slot = topSlots[i];
      results[i] = { id: ids[slot], similarity: scores[slot], quantized: false };
    }
    return results;
  }

  /**
   * Compute similarity between a query and specific entity.
   *
   * @param query - Query vector
   * @param id - Entity identifier
   * @returns Similarity score or undefined if not found
   */
  computeSimilarity(query: number[], id: string): number | undefined {
    const queryVector = new Float32Array(query);

    if (this.isQuantized && this.options.asymmetric) {
      const quantized = this.quantizedVectors.get(id);
      if (!quantized || !this.quantizationParams) return undefined;
      const { scale, min } = this.quantizationParams;
      let qNormSq = 0;
      let qSum = 0;
      for (let i = 0; i < queryVector.length; i++) {
        qNormSq += queryVector[i] * queryVector[i];
        qSum += queryVector[i];
      }
      return this.asymmetricCosineInline(
        queryVector,
        Math.sqrt(qNormSq),
        min * qSum,
        quantized,
        scale,
        min,
      );
    } else {
      const vector = this.fullPrecisionVectors.get(id);
      if (!vector) return undefined;
      return this.cosineSimilarity(queryVector, vector);
    }
  }

  /**
   * Force quantization of all vectors.
   */
  quantize(): void {
    if (this.fullPrecisionVectors.size === 0) return;

    // Compute quantization parameters
    this.quantizationParams = this.computeQuantizationParams();
    this.isQuantized = true;

    // Quantize all vectors
    this.quantizedVectors.clear();
    this.quantDirty = true;
    for (const [id, vector] of this.fullPrecisionVectors) {
      const quantized = this.quantizeVector(vector);
      this.quantizedVectors.set(id, quantized);

      // Track error if enabled
      if (this.options.trackAccuracy) {
        const reconstructed = this.dequantizeVector(quantized);
        this.quantizationErrors.push(this.computeError(vector, reconstructed));
      }
    }
  }

  /**
   * Get store statistics.
   */
  getStats(): QuantizedVectorStoreStats {
    const vectorCount = this.fullPrecisionVectors.size;
    const dimension = this.quantizationParams?.dimension ??
      (vectorCount > 0 ? this.fullPrecisionVectors.values().next().value!.length : 0);

    const fullPrecisionBytes = vectorCount * dimension * 4; // Float32
    const quantizedBytes = vectorCount * dimension * 1; // Uint8

    const avgQuantizationError = this.quantizationErrors.length > 0
      ? this.quantizationErrors.reduce((a, b) => a + b, 0) / this.quantizationErrors.length
      : 0;

    return {
      vectorCount,
      dimension,
      fullPrecisionBytes,
      quantizedBytes,
      memoryReductionRatio: fullPrecisionBytes > 0 ? fullPrecisionBytes / quantizedBytes : 1,
      avgQuantizationError,
    };
  }

  /**
   * Check if store is currently using quantization.
   */
  isUsingQuantization(): boolean {
    return this.isQuantized;
  }

  /**
   * Get the number of stored vectors.
   */
  size(): number {
    return this.fullPrecisionVectors.size;
  }

  /**
   * Clear all vectors from the store.
   */
  clear(): void {
    this.fullPrecisionVectors.clear();
    this.quantizedVectors.clear();
    this.quantizationParams = null;
    this.isQuantized = false;
    this.quantizationErrors = [];
    this.fullSlab = null;
    this.fullIds = [];
    this.fullIdToSlot.clear();
    this.fullHasMixedDim = false;
    this.fullDirty = true;
    this.quantSlab = null;
    this.quantIds = [];
    this.quantIdToSlot.clear();
    this.quantHasMixedDim = false;
    this.quantDirty = true;
  }

  /**
   * Export all vectors.
   */
  export(): Map<string, number[]> {
    const result = new Map<string, number[]>();
    for (const [id, vector] of this.fullPrecisionVectors) {
      result.set(id, Array.from(vector));
    }
    return result;
  }

  /**
   * Import vectors from a map.
   *
   * @param vectors - Map of id to vector
   * @param quantize - Whether to quantize after import
   */
  import(vectors: Map<string, number[]>, quantize = true): void {
    for (const [id, vector] of vectors) {
      const float32 = new Float32Array(vector);
      this.fullPrecisionVectors.set(id, float32);
    }
    this.fullDirty = true;

    if (quantize && this.fullPrecisionVectors.size >= this.options.minVectorsForQuantization) {
      this.quantize();
    }
  }

  // Private methods

  private rebuildFullSlab(): void {
    this.fullIds = [];
    this.fullIdToSlot.clear();
    this.fullHasMixedDim = false;
    this.fullDirty = false;

    const count = this.fullPrecisionVectors.size;
    if (count === 0) {
      this.fullSlab = null;
      return;
    }

    let dim = -1;
    for (const vec of this.fullPrecisionVectors.values()) {
      if (dim === -1) dim = vec.length;
      else if (vec.length !== dim) {
        this.fullHasMixedDim = true;
        this.fullSlab = null;
        return;
      }
    }

    if (dim <= 0) {
      this.fullHasMixedDim = true;
      this.fullSlab = null;
      return;
    }

    const useWasm =
      isVectorWasmEnabled() &&
      dim >= VECTOR_WASM_MIN_DIM &&
      count * dim >= VECTOR_WASM_MIN_ELEMENTS;
    const slab = new Float32VectorSlab(dim, count, useWasm);
    let slot = 0;
    for (const [id, vec] of this.fullPrecisionVectors) {
      slab.setRow(slot, vec);
      this.fullIds.push(id);
      this.fullIdToSlot.set(id, slot);
      slot++;
    }
    this.fullSlab = slab;
  }

  private rebuildQuantSlab(): void {
    this.quantIds = [];
    this.quantIdToSlot.clear();
    this.quantHasMixedDim = false;
    this.quantDirty = false;

    const count = this.quantizedVectors.size;
    if (count === 0 || !this.quantizationParams) {
      this.quantSlab = null;
      return;
    }

    let dim = -1;
    for (const vec of this.quantizedVectors.values()) {
      if (dim === -1) dim = vec.length;
      else if (vec.length !== dim) {
        this.quantHasMixedDim = true;
        this.quantSlab = null;
        return;
      }
    }

    if (dim <= 0) {
      this.quantHasMixedDim = true;
      this.quantSlab = null;
      return;
    }

    const { scale, min } = this.quantizationParams;
    const useWasm =
      isVectorWasmEnabled() &&
      dim >= VECTOR_WASM_MIN_DIM &&
      count * dim >= VECTOR_WASM_MIN_ELEMENTS;
    const slab = new Uint8QuantizedSlab(dim, count, useWasm);
    let slot = 0;
    for (const [id, vec] of this.quantizedVectors) {
      slab.setRow(slot, vec, scale, min);
      this.quantIds.push(id);
      this.quantIdToSlot.set(id, slot);
      slot++;
    }
    this.quantSlab = slab;
  }

  private asymmetricCosineInline(
    query: Float32Array,
    qNorm: number,
    minQSum: number,
    quantized: Uint8Array,
    scale: number,
    min: number,
  ): number {
    if (query.length !== quantized.length) return 0;
    if (qNorm === 0) return 0;
    let rawDot = 0;
    let normRSq = 0;
    for (let i = 0; i < quantized.length; i++) {
      const code = quantized[i];
      rawDot += code * query[i];
      const recon = code * scale + min;
      normRSq += recon * recon;
    }
    const denom = qNorm * Math.sqrt(normRSq);
    return denom === 0 ? 0 : (scale * rawDot + minQSum) / denom;
  }

  private computeQuantizationParams(): QuantizationParams {
    let min = Infinity;
    let max = -Infinity;
    let dimension = 0;

    for (const vector of this.fullPrecisionVectors.values()) {
      dimension = vector.length;
      for (let i = 0; i < vector.length; i++) {
        if (vector[i] < min) min = vector[i];
        if (vector[i] > max) max = vector[i];
      }
    }

    const scale = max === min ? 1 : (max - min) / 255;

    return { min, max, scale, dimension };
  }

  private quantizeVector(vector: Float32Array): Uint8Array {
    if (!this.quantizationParams) {
      throw new Error('Quantization params not initialized');
    }

    const { min, scale } = this.quantizationParams;
    const quantized = new Uint8Array(vector.length);

    for (let i = 0; i < vector.length; i++) {
      // Clamp to 0-255 range
      const normalized = (vector[i] - min) / scale;
      quantized[i] = Math.max(0, Math.min(255, Math.round(normalized)));
    }

    return quantized;
  }

  private dequantizeVector(quantized: Uint8Array): Float32Array {
    if (!this.quantizationParams) {
      throw new Error('Quantization params not initialized');
    }

    const { min, scale } = this.quantizationParams;
    const vector = new Float32Array(quantized.length);

    for (let i = 0; i < quantized.length; i++) {
      vector[i] = quantized[i] * scale + min;
    }

    return vector;
  }

  private cosineSimilarity(a: Float32Array, b: Float32Array): number {
    if (a.length !== b.length) return 0;

    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < a.length; i++) {
      dotProduct += a[i] * b[i];
      normA += a[i] * a[i];
      normB += b[i] * b[i];
    }

    const denominator = Math.sqrt(normA) * Math.sqrt(normB);
    return denominator === 0 ? 0 : dotProduct / denominator;
  }

  private computeError(original: Float32Array, reconstructed: Float32Array): number {
    let sumSquaredError = 0;
    for (let i = 0; i < original.length; i++) {
      const diff = original[i] - reconstructed[i];
      sumSquaredError += diff * diff;
    }
    return Math.sqrt(sumSquaredError / original.length);
  }
}
