/**
 * Vector Store
 *
 * Phase 4 Sprint 11: Vector storage and retrieval for semantic search.
 * Provides in-memory and SQLite-backed implementations.
 *
 * @module search/VectorStore
 */

import type { IVectorStore, VectorSearchResult } from '../types/index.js';
import {
  Float32VectorSlab,
  isVectorWasmEnabled,
  selectTopKSlots,
  VECTOR_WASM_MIN_DIM,
  VECTOR_WASM_MIN_ELEMENTS,
} from '../utils/wasm/vectorSimKernel.js';

// Re-export the canonical implementation (same binding as utils/textSimilarity —
// reaching the package root via both barrels is NOT ambiguous under ESM because
// it is one shared binding, which keeps `cosineSimilarity` importable from the root).
export { cosineSimilarity } from '../utils/textSimilarity.js';

interface DimBucket {
  readonly dim: number;
  names: string[];
  nameToSlot: Map<string, number>;
  count: number;
  f64Matrix: Float64Array | null;
  f64Norms: Float64Array | null;
  f64Scores: Float64Array | null;
  f64Cap: number;
  f32Slab: Float32VectorSlab | null;
  hasFloat32RangeIssue: boolean;
}

/**
 * In-Memory Vector Store
 *
 * Stores vectors in memory using a Map for O(1) add/remove operations and
 * maintains lazily-built contiguous typed-array slabs per dimension for fast
 * cosine similarity search. Below the WASM crossover threshold (or for
 * low-dimensional vectors), runs an optimized 4x-unrolled Float64 loop with
 * precomputed norms. Above crossover, promotes the slab into resident
 * WebAssembly linear memory and runs a 4x-unrolled SIMD `f32x4` batch kernel
 * with automatic fallback to optimized JS when WebAssembly SIMD is unavailable.
 *
 * @example
 * ```typescript
 * const store = new InMemoryVectorStore();
 * store.add("entity1", [0.1, 0.2, 0.3]);
 * store.add("entity2", [0.4, 0.5, 0.6]);
 * const results = store.search([0.1, 0.2, 0.3], 5);
 * console.log(results); // [{ name: "entity1", score: 1.0 }, ...]
 * ```
 */
export class InMemoryVectorStore implements IVectorStore {
  /** Map of entity name to embedding vector */
  private vectors: Map<string, number[]> = new Map();

  /** Lazily-built per-dimension contiguous slabs synced with `vectors`. */
  private dimBuckets: Map<number, DimBucket> | null = null;

  /** Set when removals or cross-dimension replacements require a slab rebuild. */
  private slabDirty = false;

  /**
   * Add a vector for an entity.
   *
   * @param entityName - Name of the entity
   * @param vector - Embedding vector
   */
  add(entityName: string, vector: number[]): void {
    const prev = this.vectors.get(entityName);
    this.vectors.set(entityName, vector);

    if (this.dimBuckets !== null && !this.slabDirty) {
      if (prev !== undefined) {
        if (prev.length !== vector.length) {
          this.slabDirty = true;
        } else {
          const bucket = this.dimBuckets.get(vector.length);
          if (bucket) {
            const slot = bucket.nameToSlot.get(entityName);
            if (slot !== undefined) {
              writeBucketRow(bucket, slot, vector);
            } else {
              this.slabDirty = true;
            }
          } else {
            this.slabDirty = true;
          }
        }
      } else {
        const dim = vector.length;
        let bucket = this.dimBuckets.get(dim);
        if (!bucket) {
          bucket = createDimBucket(dim, 4, false);
          this.dimBuckets.set(dim, bucket);
        }
        appendBucketRow(bucket, entityName, vector);
      }
    }
  }

  /**
   * Search for similar vectors using cosine similarity.
   *
   * @param queryVector - Query embedding vector
   * @param k - Number of results to return
   * @returns Array of results with entity name and similarity score
   */
  search(queryVector: number[], k: number): VectorSearchResult[] {
    if (this.vectors.size === 0 || k <= 0 || Number.isNaN(k)) {
      return [];
    }

    const limit = Number.isFinite(k)
      ? Math.min(this.vectors.size, Math.max(0, Math.floor(k)))
      : this.vectors.size;
    if (limit === 0) return [];

    if (this.dimBuckets === null || this.slabDirty) {
      this.rebuildSlabs();
    }

    const dim = queryVector.length;
    const bucket = this.dimBuckets!.get(dim);
    if (!bucket || bucket.count === 0) return [];

    // Check whether the WASM/Float32 SIMD path is eligible and numerically safe.
    const eligibleForF32 =
      !bucket.hasFloat32RangeIssue &&
      dim >= VECTOR_WASM_MIN_DIM &&
      bucket.count * dim >= VECTOR_WASM_MIN_ELEMENTS &&
      !hasQueryFloat32RangeIssue(queryVector);

    if (eligibleForF32) {
      if (bucket.f32Slab === null) {
        promoteBucketToF32(bucket, this.vectors);
      }
      if (!bucket.hasFloat32RangeIssue && bucket.f32Slab !== null) {
        const scores = bucket.f32Slab.batchCosine(queryVector, true);
        const topSlots = selectTopKSlots(scores, bucket.count, limit);
        const results = new Array<VectorSearchResult>(topSlots.length);
        for (let i = 0; i < topSlots.length; i++) {
          const slot = topSlots[i];
          results[i] = { name: bucket.names[slot], score: scores[slot] };
        }
        return results;
      }
    }

    // Exact Float64 path (below crossover, dim < 16, or Float32 range overflow/underflow).
    if (bucket.f64Matrix === null) {
      populateBucketF64FromMap(bucket, this.vectors);
    }
    const scores = computeBatchCosineF64(bucket, queryVector);
    const topSlots = selectTopKSlots(scores, bucket.count, limit);
    const results = new Array<VectorSearchResult>(topSlots.length);
    for (let i = 0; i < topSlots.length; i++) {
      const slot = topSlots[i];
      results[i] = { name: bucket.names[slot], score: scores[slot] };
    }
    return results;
  }

  /**
   * Remove a vector by entity name.
   *
   * @param entityName - Name of the entity to remove
   * @returns True if found and removed
   */
  remove(entityName: string): boolean {
    const removed = this.vectors.delete(entityName);
    if (removed && this.dimBuckets !== null) {
      this.slabDirty = true;
    }
    return removed;
  }

  /**
   * Get the number of vectors stored.
   *
   * @returns Number of vectors
   */
  size(): number {
    return this.vectors.size;
  }

  /**
   * Clear all vectors from the store.
   */
  clear(): void {
    this.vectors.clear();
    this.dimBuckets = null;
    this.slabDirty = false;
  }

  /**
   * Check if a vector exists for an entity.
   *
   * @param entityName - Name of the entity
   * @returns True if vector exists
   */
  has(entityName: string): boolean {
    return this.vectors.has(entityName);
  }

  /**
   * Get the vector for an entity.
   *
   * @param entityName - Name of the entity
   * @returns Vector if found, undefined otherwise
   */
  get(entityName: string): number[] | undefined {
    return this.vectors.get(entityName);
  }

  /**
   * Get all entity names with stored vectors.
   *
   * @returns Array of entity names
   */
  getEntityNames(): string[] {
    return Array.from(this.vectors.keys());
  }

  /**
   * Load vectors from an iterable source.
   *
   * @param entries - Iterable of [entityName, vector] pairs
   */
  loadFrom(entries: Iterable<[string, number[]]>): void {
    for (const [name, vector] of entries) {
      this.add(name, vector);
    }
  }

  private rebuildSlabs(): void {
    const countsByDim = new Map<number, number>();
    for (const vec of this.vectors.values()) {
      const dim = vec.length;
      countsByDim.set(dim, (countsByDim.get(dim) ?? 0) + 1);
    }

    const buckets = new Map<number, DimBucket>();
    for (const [dim, count] of countsByDim) {
      const preferF32 = dim >= VECTOR_WASM_MIN_DIM && count * dim >= VECTOR_WASM_MIN_ELEMENTS;
      buckets.set(dim, createDimBucket(dim, count, preferF32));
    }

    for (const [name, vec] of this.vectors) {
      const bucket = buckets.get(vec.length)!;
      appendBucketRow(bucket, name, vec);
    }

    this.dimBuckets = buckets;
    this.slabDirty = false;
  }
}

function createDimBucket(dim: number, initialCap: number, preferF32: boolean): DimBucket {
  const cap = Math.max(4, initialCap);
  if (preferF32) {
    return {
      dim,
      names: [],
      nameToSlot: new Map(),
      count: 0,
      f64Matrix: null,
      f64Norms: null,
      f64Scores: null,
      f64Cap: 0,
      f32Slab: new Float32VectorSlab(dim, cap, isVectorWasmEnabled()),
      hasFloat32RangeIssue: false,
    };
  }
  return {
    dim,
    names: [],
    nameToSlot: new Map(),
    count: 0,
    f64Matrix: new Float64Array(cap * dim),
    f64Norms: new Float64Array(cap),
    f64Scores: new Float64Array(cap),
    f64Cap: cap,
    f32Slab: null,
    hasFloat32RangeIssue: false,
  };
}

function ensureF64Capacity(bucket: DimBucket, minCap: number): void {
  if (bucket.f64Cap >= minCap) return;
  let nextCap = Math.max(4, bucket.f64Cap);
  while (nextCap < minCap) nextCap *= 2;
  const nextMat = new Float64Array(nextCap * bucket.dim);
  const nextNorms = new Float64Array(nextCap);
  if (bucket.f64Matrix && bucket.count > 0) {
    nextMat.set(bucket.f64Matrix.subarray(0, bucket.count * bucket.dim));
    nextNorms.set(bucket.f64Norms!.subarray(0, bucket.count));
  }
  bucket.f64Matrix = nextMat;
  bucket.f64Norms = nextNorms;
  bucket.f64Scores = new Float64Array(nextCap);
  bucket.f64Cap = nextCap;
}

function writeBucketRow(bucket: DimBucket, slot: number, vector: number[]): void {
  const dim = bucket.dim;
  if (bucket.f32Slab !== null) {
    if (bucket.f32Slab.setRow(slot, vector)) {
      bucket.hasFloat32RangeIssue = true;
    }
  }
  if (bucket.f64Matrix !== null) {
    const base = slot * dim;
    const mat = bucket.f64Matrix;
    let normSq = 0;
    for (let i = 0; i < dim; i++) {
      const v = vector[i];
      mat[base + i] = v;
      normSq += v * v;
    }
    bucket.f64Norms![slot] = Math.sqrt(normSq);
  }
}

function appendBucketRow(bucket: DimBucket, name: string, vector: number[]): void {
  const slot = bucket.count;
  bucket.names.push(name);
  bucket.nameToSlot.set(name, slot);
  if (bucket.f32Slab !== null) {
    bucket.f32Slab.ensureCapacity(slot + 1);
  }
  if (bucket.f64Matrix !== null) {
    ensureF64Capacity(bucket, slot + 1);
  }
  bucket.count = slot + 1;
  writeBucketRow(bucket, slot, vector);
}

function promoteBucketToF32(bucket: DimBucket, vectors: Map<string, number[]>): void {
  const slab = new Float32VectorSlab(bucket.dim, bucket.count, isVectorWasmEnabled());
  let rangeIssue = false;
  for (let slot = 0; slot < bucket.count; slot++) {
    const vec = vectors.get(bucket.names[slot])!;
    if (slab.setRow(slot, vec)) {
      rangeIssue = true;
      break;
    }
  }
  if (rangeIssue) {
    bucket.hasFloat32RangeIssue = true;
    return;
  }
  bucket.f32Slab = slab;
  // Release F64 mirror once F32 slab is active to avoid holding duplicate matrices.
  bucket.f64Matrix = null;
  bucket.f64Norms = null;
  bucket.f64Scores = null;
  bucket.f64Cap = 0;
}

function populateBucketF64FromMap(bucket: DimBucket, vectors: Map<string, number[]>): void {
  const cap = Math.max(4, bucket.count);
  const dim = bucket.dim;
  const mat = new Float64Array(cap * dim);
  const norms = new Float64Array(cap);
  for (let slot = 0; slot < bucket.count; slot++) {
    const vec = vectors.get(bucket.names[slot])!;
    const base = slot * dim;
    let normSq = 0;
    for (let i = 0; i < dim; i++) {
      const v = vec[i];
      mat[base + i] = v;
      normSq += v * v;
    }
    norms[slot] = Math.sqrt(normSq);
  }
  bucket.f64Matrix = mat;
  bucket.f64Norms = norms;
  bucket.f64Scores = new Float64Array(cap);
  bucket.f64Cap = cap;
}

function hasQueryFloat32RangeIssue(query: number[]): boolean {
  let normSq64 = 0;
  let normSq32 = 0;
  for (let i = 0; i < query.length; i++) {
    const v = query[i];
    normSq64 += v * v;
    const f = Math.fround(v);
    normSq32 += f * f;
  }
  return Number.isFinite(normSq64) && normSq64 > 0 && (normSq32 === 0 || !Number.isFinite(normSq32));
}

function computeBatchCosineF64(bucket: DimBucket, query: number[]): Float64Array {
  const dim = bucket.dim;
  const count = bucket.count;
  const scores = bucket.f64Scores!;
  let qNormSq = 0;
  for (let i = 0; i < dim; i++) {
    const v = query[i];
    qNormSq += v * v;
  }
  const qNorm = Math.sqrt(qNormSq);
  if (qNorm === 0) {
    scores.fill(0, 0, count);
    return scores;
  }

  const mat = bucket.f64Matrix!;
  const norms = bucket.f64Norms!;

  for (let row = 0; row < count; row++) {
    const denom = qNorm * norms[row];
    if (denom === 0) {
      scores[row] = 0;
      continue;
    }
    const base = row * dim;
    // Sequential accumulation preserves bit-for-bit IEEE-754 Float64 parity
    // with cosineSimilarity() for small/low-dim stores below the WASM crossover.
    let dot = 0;
    for (let i = 0; i < dim; i++) {
      dot += mat[base + i] * query[i];
    }
    let sim = dot / denom;
    if (sim > 1) sim = 1;
    else if (sim < -1) sim = -1;
    scores[row] = sim;
  }
  return scores;
}

/**
 * SQLite Vector Store
 *
 * Persists vectors to SQLite storage while maintaining an in-memory cache
 * for fast search operations. Combines persistence with performance.
 *
 * Uses SQLiteStorage's embedding storage methods for persistence.
 *
 * @example
 * ```typescript
 * const store = new SQLiteVectorStore(sqliteStorage);
 * await store.initialize();
 * store.add("entity1", [0.1, 0.2, 0.3]);
 * const results = store.search([0.1, 0.2, 0.3], 5);
 * ```
 */
export class SQLiteVectorStore implements IVectorStore {
  /** In-memory cache for fast search */
  private memoryStore: InMemoryVectorStore = new InMemoryVectorStore();

  /** SQLite storage reference for persistence */
  private storage: SQLiteStorageWithEmbeddings | null = null;

  /** Whether the store has been initialized */
  private initialized = false;

  /** Model name used for embeddings */
  private embeddingModel: string = '';

  /** Content hash per entity, for vectors that carry one */
  private contentHashes = new Map<string, string>();

  /**
   * Create a SQLite vector store.
   *
   * @param storage - SQLite storage instance with embedding support
   * @param embeddingModel - Model name used for embeddings
   */
  constructor(storage?: SQLiteStorageWithEmbeddings, embeddingModel: string = 'unknown') {
    this.storage = storage || null;
    this.embeddingModel = embeddingModel;
  }

  /**
   * Initialize the store by loading vectors from SQLite.
   */
  async initialize(): Promise<void> {
    if (this.initialized) return;

    if (this.storage) {
      await this.storage.ensureLoaded?.();

      // Load all embeddings from SQLite
      const embeddings = await this.storage.loadAllEmbeddings();
      const metadata = await this.storage.loadEmbeddingMetadata?.();
      const modelByName = new Map((metadata ?? []).map((m): [string, typeof m] => [m.entityName, m]));

      for (const [name, vector] of embeddings) {
        const row = modelByName.get(name);
        // Skip rows that another embedding model wrote; keep them in SQLite
        if (row && row.embeddingModel !== this.embeddingModel) continue;

        this.memoryStore.add(name, vector);
        if (row?.contentHash != null) {
          this.contentHashes.set(name, row.contentHash);
        }
      }
    }

    this.initialized = true;
  }

  /**
   * Add a vector for an entity.
   * Stores in both memory and SQLite for persistence.
   *
   * @param entityName - Name of the entity
   * @param vector - Embedding vector
   * @param contentHash - Optional hash of the source content; replaces any earlier hash for the entity
   */
  add(entityName: string, vector: number[], contentHash?: string): void {
    // Persist first: a failed write leaves no vector or hash in memory
    if (this.storage) {
      this.storage.storeEmbedding(entityName, vector, this.embeddingModel, contentHash);
    }

    this.memoryStore.add(entityName, vector);

    if (contentHash === undefined) {
      this.contentHashes.delete(entityName);
    } else {
      this.contentHashes.set(entityName, contentHash);
    }
  }

  /**
   * Search for similar vectors using cosine similarity.
   *
   * @param queryVector - Query embedding vector
   * @param k - Number of results to return
   * @returns Array of results with entity name and similarity score
   */
  search(queryVector: number[], k: number): VectorSearchResult[] {
    return this.memoryStore.search(queryVector, k);
  }

  /**
   * Remove a vector by entity name.
   *
   * @param entityName - Name of the entity to remove
   * @returns True if found and removed
   */
  remove(entityName: string): boolean {
    const removed = this.memoryStore.remove(entityName);
    this.contentHashes.delete(entityName);

    // Remove from SQLite even when the store is not initialized yet
    if (this.storage) {
      this.storage.removeEmbedding(entityName);
    }

    return removed;
  }

  /**
   * Get the number of vectors stored.
   *
   * @returns Number of vectors
   */
  size(): number {
    return this.memoryStore.size();
  }

  /**
   * Clear all vectors from the store.
   */
  clear(): void {
    this.memoryStore.clear();
    this.contentHashes.clear();

    if (this.storage) {
      this.storage.clearAllEmbeddings();
    }
  }

  /**
   * Check if a vector exists for an entity.
   *
   * @param entityName - Name of the entity
   * @returns True if vector exists
   */
  has(entityName: string): boolean {
    return this.memoryStore.has(entityName);
  }

  /**
   * Get the vector for an entity.
   *
   * @param entityName - Name of the entity
   * @returns Vector if found, undefined otherwise
   */
  get(entityName: string): number[] | undefined {
    return this.memoryStore.get(entityName);
  }

  /**
   * Get the content hash stored with the vector for an entity.
   *
   * @param entityName - Name of the entity
   * @returns The stored hash, or `undefined` when none is stored
   */
  getContentHash(entityName: string): string | undefined {
    return this.contentHashes.get(entityName);
  }

  /**
   * Set the SQLite storage reference.
   *
   * @param storage - SQLite storage instance
   */
  setStorage(storage: SQLiteStorageWithEmbeddings): void {
    this.storage = storage;
  }

  /**
   * Set the embedding model name.
   *
   * @param model - Model name
   */
  setEmbeddingModel(model: string): void {
    this.embeddingModel = model;
  }
}

/**
 * Interface for SQLite storage with embedding support.
 *
 * This is a subset of SQLiteStorage that only includes embedding-related methods.
 * Allows for loose coupling between VectorStore and SQLiteStorage.
 */
export interface SQLiteStorageWithEmbeddings {
  /**
   * Store an embedding for an entity.
   *
   * @param entityName - Name of the entity
   * @param vector - Embedding vector
   * @param model - Model name used for the embedding
   * @param contentHash - Optional hash of the source content
   */
  storeEmbedding(entityName: string, vector: number[], model: string, contentHash?: string): void;

  /**
   * Load all embeddings from storage.
   *
   * @returns Array of [entityName, vector] pairs
   */
  loadAllEmbeddings(): Promise<[string, number[]][]>;

  /**
   * Remove an embedding for an entity.
   *
   * @param entityName - Name of the entity
   */
  removeEmbedding(entityName: string): void;

  /**
   * Clear all embeddings from storage.
   */
  clearAllEmbeddings(): void;

  /**
   * Load the model name and content hash stored with each embedding.
   *
   * @returns One metadata row per stored embedding
   */
  loadEmbeddingMetadata?(): Promise<Array<{ entityName: string; embeddingModel: string; contentHash: string | null }>>;

  /**
   * Load storage that is not loaded yet.
   */
  ensureLoaded?(): Promise<void>;
}

/**
 * Check whether a storage object exposes the embedding methods that
 * SQLiteVectorStore needs.
 *
 * @param storage - Any storage object
 * @returns True when the four embedding methods exist
 * @internal
 */
export function isEmbeddingStorage(storage: unknown): storage is SQLiteStorageWithEmbeddings {
  if (typeof storage !== 'object' || storage === null) return false;
  const candidate = storage as Record<string, unknown>;
  return (
    typeof candidate.storeEmbedding === 'function' &&
    typeof candidate.loadAllEmbeddings === 'function' &&
    typeof candidate.removeEmbedding === 'function' &&
    typeof candidate.clearAllEmbeddings === 'function'
  );
}

/**
 * Create a vector store based on storage type.
 *
 * @param storageType - Storage type: 'jsonl' or 'sqlite'
 * @param storage - Optional SQLite storage reference for 'sqlite' type
 * @param embeddingModel - Optional model name for embedding tracking
 * @returns Vector store instance
 */
export function createVectorStore(
  storageType: 'jsonl' | 'sqlite' = 'jsonl',
  storage?: SQLiteStorageWithEmbeddings,
  embeddingModel?: string
): IVectorStore {
  switch (storageType) {
    case 'sqlite':
      return new SQLiteVectorStore(storage, embeddingModel);
    case 'jsonl':
    default:
      return new InMemoryVectorStore();
  }
}
