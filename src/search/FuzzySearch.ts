/**
 * Fuzzy Search
 *
 * Search with typo tolerance using Levenshtein distance similarity.
 * Uses the in-repo worker pool for parallel processing on large datasets.
 *
 * @module search/FuzzySearch
 */

import { borrowGraphView } from '../utils/graphCopy.js';
import type { Entity, KnowledgeGraph, LowercaseData } from '../types/index.js';
import type { GraphStorage } from '../core/GraphStorage.js';
import type { CachePressureCoordinator } from '../utils/CachePressureCoordinator.js';
import { levenshteinDistance } from '../utils/index.js';
import { logger } from '../utils/logger.js';
import { cleanupExpiredEntries, evictOldest, getGraphGenerations } from '../utils/searchCache.js';
import { FUZZY_SEARCH_LIMITS, SEARCH_LIMITS } from '../utils/constants.js';
import { SearchFilterChain, type SearchFilters } from './SearchFilterChain.js';
import { NGramIndex } from './NGramIndex.js';
import type { BloomPreScreener } from './BloomPreScreener.js';
import { collectInducedRelations } from './inducedSubgraph.js';
import type { WorkerInput } from '../workers/levenshteinWorker.js';
import { cpus as poolCpus, pool as createThreadPool, type Pool } from '../utils/threadPool.js';
import { fileURLToPath } from 'url';
import { dirname, join, normalize } from 'path';
import { existsSync } from 'fs';

/**
 * Default fuzzy search similarity threshold (70% match required).
 * Lower values are more permissive (more typos tolerated).
 * Higher values are stricter (fewer typos tolerated).
 */
export const DEFAULT_FUZZY_THRESHOLD = 0.7;

/**
 * Phase 4 Sprint 3: Cache entry for fuzzy search results.
 */
interface FuzzyCacheEntry {
  /** Cached entity names that matched */
  entityNames: string[];
  /** Entity count when cache was created (for invalidation) */
  entityCount: number;
  /** Storage mutation generation; count alone misses same-size updates. */
  entityGeneration: number;
  /** Timestamp when cached */
  timestamp: number;
}

/**
 * Phase 4 Sprint 3: Maximum cache size to prevent memory bloat.
 */
const FUZZY_CACHE_MAX_SIZE = 100;

/**
 * Phase 4 Sprint 3: Cache TTL in milliseconds (5 minutes).
 */
const FUZZY_CACHE_TTL_MS = 5 * 60 * 1000;

/**
 * Phase 7 Sprint 3: Minimum number of entities to activate worker pool.
 */
const WORKER_MIN_ENTITIES = 500;

/**
 * Phase 7 Sprint 3: Maximum threshold for worker pool activation.
 * Higher thresholds have fewer matches, so single-threaded is faster.
 */
const WORKER_MAX_THRESHOLD = 0.8;

/** Amortize worker scheduling over useful text, rather than host CPU count alone. */
const WORKER_TARGET_CHARACTERS = 64 * 1024;
const WORKER_MIN_CHUNK_ENTITIES = 250;

/** Matches the exact ECMAScript `\s` whitespace set used by `String.prototype.split(/\s+/)`. */
function isWhitespaceCode(c: number): boolean {
  if (c === 0x20) return true;
  if (c < 0x20) return c >= 0x09 && c <= 0x0d;
  if (c < 0xa0) return false;
  return (
    c === 0xa0 ||
    c === 0x1680 ||
    c === 0xfeff ||
    (c >= 0x2000 && c <= 0x200a) ||
    c === 0x2028 ||
    c === 0x2029 ||
    c === 0x202f ||
    c === 0x205f ||
    c === 0x3000
  );
}

/** Build a 128-byte ASCII presence bitmap for fast substring-impossibility rejection. */
function buildAsciiCharMask(queryLower: string): Uint8Array {
  const mask = new Uint8Array(128);
  for (let i = 0; i < queryLower.length; i++) {
    const c = queryLower.charCodeAt(i);
    if (c < 128) mask[c] = 1;
  }
  return mask;
}

/**
 * Match result from worker.
 */
interface MatchResult {
  name: string;
  score: number;
  matchedIn: 'name' | 'type' | 'observation';
}

/**
 * Options for FuzzySearch constructor.
 */
export interface FuzzySearchOptions {
  /**
   * Whether to use worker pool for parallel processing.
   * Set to false for testing or when workers are not available.
   * Default: true
   */
  useWorkerPool?: boolean;

  /** Optional NGramIndex used only with approximatePrefilter enabled. */
  ngramIndex?: NGramIndex;

  /**
   * Allow n-gram/Bloom candidate rejection, which can lose valid fuzzy matches.
   * Default false: exact recall is retained even when indexes are attached.
   */
  approximatePrefilter?: boolean;

  /**
   * Jaccard similarity threshold used when querying the NGramIndex prefilter.
   * Lower values allow more candidates through (safer, less filtering).
   * Default: 0.1
   */
  ngramThreshold?: number;

  /** Optional global cache-pressure coordinator supplied by ManagerContext. */
  cachePressure?: CachePressureCoordinator;
}

/**
 * Performs fuzzy search with configurable similarity threshold.
 */
export class FuzzySearch {
  readonly name = 'search-fuzzy';

  /**
   * Phase 4 Sprint 3: Result cache for fuzzy search.
   * Maps cache key -> cached entity names.
   */
  private fuzzyResultCache: Map<string, FuzzyCacheEntry> = new Map();

  /**
   * Phase 8: Worker pool from `utils/threadPool.ts`.
   * Initialized lazily when needed.
   */
  private workerPool: Pool | null = null;

  /** Storage replaces lowercase records on mutation; old payloads are collected automatically. */
  private workerEntityCache = new WeakMap<LowercaseData, WorkerInput['entities'][number]>();

  /**
   * Phase 7 Sprint 3: Path to the worker script.
   */
  private workerPath: string;

  /**
   * Phase 8: Whether to use worker pool for parallel processing.
   * Can be disabled for testing or when workers are not available.
   */
  private useWorkerPool: boolean;

  /**
   * Feature 6: Optional NGramIndex used as a prefilter before Levenshtein.
   * When set, only the candidate set returned by the NGramIndex is passed to
   * `performFuzzyMatch`, potentially skipping most of the corpus.
   */
  private ngramIndex: NGramIndex | null;

  /**
   * Feature 6: Jaccard threshold for NGramIndex prefilter queries.
   */
  private ngramThreshold: number;
  private approximatePrefilter: boolean;
  private cachePressure?: CachePressureCoordinator;

  /**
   * Optional exact-token pre-screener. Candidate rejection is approximate
   * for fuzzy matching and only runs with approximatePrefilter enabled.
   */
  private bloomPreScreener: BloomPreScreener | null = null;

  constructor(private storage: GraphStorage, options: FuzzySearchOptions = {}) {
    this.useWorkerPool = options.useWorkerPool ?? true;
    this.ngramIndex = options.ngramIndex ?? null;
    this.ngramThreshold = options.ngramThreshold ?? 0.1;
    this.approximatePrefilter = options.approximatePrefilter ?? false;
    this.cachePressure = options.cachePressure;
    this.cachePressure?.register(this);
    // Resolve the Levenshtein worker across every build layout. The worker
    // always ships at dist/workers/levenshteinWorker.{js,cjs}, but the file
    // that runs THIS code can live at several depths depending on the build:
    //   - dist/search/FuzzySearch.js         (unbundled tsc; currentDir=dist/search)
    //   - dist/search/index.js               (tsup subpath entry; currentDir=dist/search)
    //   - dist/<hash>.js  or  dist/index.js  (tsup shared chunk / root bundle; currentDir=dist)
    //   - dist/cli/index.js                  (CLI bundle; currentDir=dist/cli)
    //   - src/search/FuzzySearch.ts          (vitest; worker lives under <root>/dist)
    // A single hard-coded relative path only matched the unbundled dist/search
    // case, so bundled consumers silently lost the worker pool. Probe an
    // ordered candidate list and take the first that exists.
    const currentFileUrl = import.meta.url;
    const currentDir = dirname(fileURLToPath(currentFileUrl));
    const resolved = FuzzySearch.resolveWorkerPath(currentFileUrl, currentDir);

    if (resolved) {
      this.workerPath = resolved;
    } else {
      // No worker binary found for any known layout — run single-threaded.
      this.workerPath = normalize(join(currentDir, '..', 'workers', 'levenshteinWorker.js'));
      this.useWorkerPool = false;
    }
  }

  /**
   * Resolve the Levenshtein worker path across all build layouts.
   *
   * Extension preference follows the caller's own module extension (a `.cjs`
   * bundle prefers the CJS worker, otherwise the ESM `.js` worker) so the
   * spawned worker matches the host's module system; the other extension is
   * still tried as a fallback. Returns the first existing candidate, or
   * `null` when no worker binary is present (single-threaded fallback).
   *
   * Exposed (via a static method) so the resolution logic is unit-testable
   * without constructing a full `FuzzySearch` against real storage.
   */
  static resolveWorkerPath(moduleUrl: string, currentDir: string): string | null {
    const preferCjs = moduleUrl.endsWith('.cjs');
    const exts = preferCjs ? ['.cjs', '.js'] : ['.js', '.cjs'];

    // Directory roots that may contain a sibling/descendant `workers/` dir,
    // ordered from most- to least-specific relative to `currentDir`.
    const workerDirs = [
      join(currentDir, 'workers'), // currentDir = dist root (bundled chunk/root)
      join(currentDir, '..', 'workers'), // currentDir = dist/search | dist/cli
      join(currentDir, '..', '..', 'dist', 'workers'), // src/search during tests
      join(currentDir, '..', 'dist', 'workers'), // src root fallback
      join(currentDir, '..', '..', 'workers'), // deeper nesting fallback
    ];

    for (const dir of workerDirs) {
      for (const ext of exts) {
        const candidate = normalize(join(dir, `levenshteinWorker${ext}`));
        if (existsSync(candidate)) {
          return candidate;
        }
      }
    }
    return null;
  }

  /**
   * Phase 4 Sprint 3: Generate cache key for fuzzy search parameters.
   */
  private generateCacheKey(
    query: string,
    threshold: number,
    tags?: string[],
    minImportance?: number,
    maxImportance?: number,
    offset?: number,
    limit?: number,
    projectId?: string
  ): string {
    return JSON.stringify({
      q: query.toLowerCase(),
      t: threshold,
      tags: tags ? [...tags].sort() : [],
      min: minImportance,
      max: maxImportance,
      off: offset,
      lim: limit,
      pid: projectId,
    });
  }

  /**
   * Set (or replace) the index used in approximatePrefilter mode.
   *
   * The index should already be populated with the same documents that are
   * stored in the backing `GraphStorage`. This heuristic is inactive unless
   * approximatePrefilter is enabled. Setting null disables the heuristic.
   *
   * @param index - Populated NGramIndex, or null to disable prefiltering.
   * @param threshold - Optional Jaccard threshold override (default: 0.1).
   */
  setNgramIndex(index: NGramIndex | null, threshold?: number): void {
    this.ngramIndex = index;
    this.clearCache();
    if (threshold !== undefined) {
      this.ngramThreshold = threshold;
    }
  }

  /** Explicitly allow recall-losing n-gram/Bloom rejection (disabled by default). */
  setApproximatePrefilter(enabled: boolean): void {
    this.approximatePrefilter = enabled;
    this.clearCache();
  }

  /**
   * Feature 6: Return the currently attached NGramIndex (or null).
   */
  getNgramIndex(): NGramIndex | null {
    return this.ngramIndex;
  }

  /**
   * Phase 4 Sprint 3: Clear the fuzzy search cache.
   */
  clearCache(): void {
    this.fuzzyResultCache.clear();
  }

  /** Result entry count for cache-pressure coordination. */
  currentEntries(): number {
    return this.fuzzyResultCache.size;
  }

  /** Drop oldest cached results until at or below `targetEntries`. */
  evictTo(targetEntries: number): void {
    const target = Math.max(0, Math.floor(targetEntries));
    evictOldest(this.fuzzyResultCache, target, entry => entry.timestamp);
  }

  /**
   * Attach a `BloomPreScreener` for opt-in candidate pre-screening.
   * Pass `null` to detach. The screener narrows the candidate set
   * before the Levenshtein scan only in approximatePrefilter mode.
   * Verification removes false positives, but cannot restore excluded matches.
   */
  setBloomPreScreener(screener: BloomPreScreener | null): void {
    this.bloomPreScreener = screener;
    this.fuzzyResultCache.clear(); // candidate-set change invalidates cache
  }

  /** Whether a `BloomPreScreener` is currently attached. */
  hasBloomPreScreener(): boolean {
    return this.bloomPreScreener !== null;
  }

  /**
   * Phase 4 Sprint 3: Invalidate stale cache entries.
   */
  private cleanupCache(): void {
    cleanupExpiredEntries(
      this.fuzzyResultCache,
      FUZZY_CACHE_TTL_MS,
      FUZZY_CACHE_MAX_SIZE,
      entry => entry.timestamp
    );
  }

  /**
   * Fuzzy search for entities with typo tolerance and pagination.
   *
   * Uses Levenshtein distance to calculate similarity between strings.
   * Matches if similarity >= threshold (0.0 to 1.0).
   *
   * Phase 4 Sprint 3: Implements result caching for repeated queries.
   *
   * @param query - Search query
   * @param threshold - Similarity threshold (0.0 to 1.0), default DEFAULT_FUZZY_THRESHOLD
   * @param tags - Optional tags filter
   * @param minImportance - Optional minimum importance
   * @param maxImportance - Optional maximum importance
   * @param offset - Number of results to skip (default: 0)
   * @param limit - Maximum number of results (default: 50, max: 200)
   * @returns Filtered knowledge graph with fuzzy matches and pagination applied
   */
  async fuzzySearch(
    query: string,
    threshold: number = DEFAULT_FUZZY_THRESHOLD,
    tags?: string[],
    minImportance?: number,
    maxImportance?: number,
    offset: number = 0,
    limit: number = SEARCH_LIMITS.DEFAULT,
    projectId?: string
  ): Promise<KnowledgeGraph> {
    if (query.length > FUZZY_SEARCH_LIMITS.MAX_QUERY_LENGTH) {
      throw new RangeError(
        `Fuzzy search query exceeds maximum length of ${FUZZY_SEARCH_LIMITS.MAX_QUERY_LENGTH}`
      );
    }

    const { entities, fromLiveCache } = await this.readEntities();
    const queryLower = query.toLowerCase();
    const entityGeneration = getGraphGenerations(this.storage).entity;

    // Phase 4 Sprint 3: Generate cache key and check cache (O(k) lookup via getEntityByName)
    const cacheKey = this.generateCacheKey(query, threshold, tags, minImportance, maxImportance, offset, limit, projectId);
    const cached = this.fuzzyResultCache.get(cacheKey);

    // Check if cache is valid (entity count and generation haven't changed)
    if (cached && cached.entityCount === entities.length && cached.entityGeneration === entityGeneration) {
      const now = Date.now();
      if (now - cached.timestamp < FUZZY_CACHE_TTL_MS) {
        return this.resolveCachedNames(cached.entityNames, entities, fromLiveCache);
      }
    }

    const filters: SearchFilters = { tags, minImportance, maxImportance, projectId };
    const pagination = SearchFilterChain.validatePagination(offset, limit);
    const hasApproximatePrefilter =
      this.approximatePrefilter && (this.ngramIndex !== null || this.bloomPreScreener !== null);
    const mayUseWorkers =
      this.useWorkerPool &&
      threshold < WORKER_MAX_THRESHOLD &&
      entities.length >= WORKER_MIN_ENTITIES;

    let paginatedEntities: Entity[];

    if (!hasApproximatePrefilter && !mayUseWorkers) {
      // Fast single-pass fused filter + fuzzy match + early-stop pagination.
      const qLen = queryLower.length;
      const alwaysMatches = threshold <= 0 || qLen === 0;
      const maxDistAtQLen = alwaysMatches
        ? 0
        : Math.floor((1 - threshold) * qLen + Number.EPSILON * qLen);
      const queryAsciiMask = alwaysMatches ? undefined : buildAsciiCharMask(queryLower);

      paginatedEntities = SearchFilterChain.filterAndPaginateMatching(
        entities,
        filters,
        pagination,
        alwaysMatches
          ? undefined
          : (e) => this.entityFuzzyMatches(e, queryLower, threshold, maxDistAtQLen, queryAsciiMask!),
      );
    } else {
      // Resolve version visibility from the complete graph before narrowing candidates.
      const eligibleEntities = SearchFilterChain.applyFilters(entities, filters);

      // These heuristics cannot prove rejection under substring/word fuzzy
      // semantics. Use them only when the caller explicitly accepts recall loss.
      let candidateEntities: readonly Entity[] = eligibleEntities;
      if (this.approximatePrefilter && this.ngramIndex) {
        const candidateIds = new Set(this.ngramIndex.query(query, this.ngramThreshold));
        if (candidateIds.size > 0) {
          candidateEntities = candidateEntities.filter(e => candidateIds.has(e.name));
        }
        // If the NGramIndex returns zero candidates, fall back to full scan to
        // avoid missing results (can happen for very short queries or very high
        // threshold values).
      }

      // Optional Bloom pre-screen layered AFTER the NGram prefilter.
      if (this.approximatePrefilter && this.bloomPreScreener && !this.bloomPreScreener.isBuilt() && entities.length > 0) {
        await this.bloomPreScreener.build();
      }
      if (this.approximatePrefilter && this.bloomPreScreener && this.bloomPreScreener.isBuilt()) {
        const screened = new Set(this.bloomPreScreener.intersectCandidates(query));
        if (screened.size > 0 && screened.size < candidateEntities.length) {
          candidateEntities = candidateEntities.filter((e) => screened.has(e.name));
        }
      }

      const shouldUseWorkers =
        this.useWorkerPool &&
        candidateEntities.length >= WORKER_MIN_ENTITIES &&
        threshold < WORKER_MAX_THRESHOLD;

      if (shouldUseWorkers) {
        const fuzzyMatched = await this.searchWithWorkers(query, threshold, candidateEntities as Entity[]);
        paginatedEntities = SearchFilterChain.paginate(fuzzyMatched, pagination);
      } else {
        paginatedEntities = this.performFuzzyMatchPaginated(
          candidateEntities,
          queryLower,
          threshold,
          pagination.offset,
          pagination.limit,
        );
      }
    }

    // Phase 4 Sprint 3: Cache the results
    const matchedNames = new Array<string>(paginatedEntities.length);
    for (let i = 0; i < paginatedEntities.length; i++) {
      matchedNames[i] = paginatedEntities[i].name;
    }
    this.fuzzyResultCache.set(cacheKey, {
      entityNames: matchedNames,
      entityCount: entities.length,
      entityGeneration,
      timestamp: Date.now(),
    });
    this.cachePressure?.evictIfOverBudget();

    // Cleanup old cache entries periodically
    if (this.fuzzyResultCache.size > FUZZY_CACHE_MAX_SIZE / 2) {
      this.cleanupCache();
    }

    if (paginatedEntities.length === 0) {
      return { entities: [], relations: [] };
    }

    const outputEntities = fromLiveCache
      ? paginatedEntities.map(e => borrowGraphView(e))
      : paginatedEntities;
    const filteredRelations = collectInducedRelations(this.storage, new Set(matchedNames));

    return {
      entities: outputEntities,
      relations: filteredRelations,
    };
  }

  /**
   * Access loaded entities without triggering a full-graph deep-copy and freeze,
   * falling back to `loadGraph()` for minimal storage doubles.
   */
  private async readEntities(): Promise<{ entities: readonly Entity[]; fromLiveCache: boolean }> {
    const storage = this.storage;
    if (typeof storage.ensureLoaded === 'function') {
      await storage.ensureLoaded();
      const cached = storage.cachedGraph;
      if (cached) {
        return { entities: cached.entities, fromLiveCache: true };
      }
    }
    const graph = await storage.loadGraph();
    return { entities: graph.entities, fromLiveCache: false };
  }

  /** Resolve cached entity names in O(k) via `getEntityByName` when available. */
  private resolveCachedNames(
    entityNames: string[],
    entities: readonly Entity[],
    fromLiveCache: boolean,
  ): KnowledgeGraph {
    if (entityNames.length === 0) {
      return { entities: [], relations: [] };
    }

    if (typeof this.storage.getEntityByName === 'function') {
      const resolved: Entity[] = [];
      const nameSet = new Set<string>();
      for (let i = 0; i < entityNames.length; i++) {
        const name = entityNames[i];
        const entity = this.storage.getEntityByName(name);
        if (entity) {
          resolved.push(fromLiveCache ? borrowGraphView(entity) : entity);
          nameSet.add(name);
        }
      }
      if (resolved.length === 0) {
        return { entities: [], relations: [] };
      }
      return {
        entities: resolved,
        relations: collectInducedRelations(this.storage, nameSet),
      };
    }

    const cachedNameSet = new Set(entityNames);
    const cachedEntities = entities.filter(e => cachedNameSet.has(e.name));
    return {
      entities: cachedEntities,
      relations: collectInducedRelations(this.storage, cachedNameSet),
    };
  }

  /**
   * Perform single-threaded fuzzy matching with early-stop pagination.
   */
  private performFuzzyMatchPaginated(
    entities: readonly Entity[],
    queryLower: string,
    threshold: number,
    offset: number,
    limit: number,
  ): Entity[] {
    const start = Math.trunc(offset);
    const end = Math.trunc(offset + limit);
    if (!(end > start) || entities.length === 0) {
      return [];
    }

    const qLen = queryLower.length;
    if (threshold <= 0 || qLen === 0) {
      return entities.slice(start, end) as Entity[];
    }

    const maxDistAtQLen = Math.floor((1 - threshold) * qLen + Number.EPSILON * qLen);
    const queryAsciiMask = buildAsciiCharMask(queryLower);
    const page: Entity[] = [];
    let matched = 0;

    for (let i = 0; i < entities.length; i++) {
      const entity = entities[i];
      if (!this.entityFuzzyMatches(entity, queryLower, threshold, maxDistAtQLen, queryAsciiMask)) {
        continue;
      }
      if (matched >= start) {
        page.push(entity);
      }
      matched++;
      if (matched >= end) {
        break;
      }
    }

    return page;
  }

  /**
   * Test whether a single entity fuzzily matches `queryLower` across its name,
   * entityType, and observations without intermediate array or regex-split allocations.
   */
  private entityFuzzyMatches(
    e: Entity,
    queryLower: string,
    threshold: number,
    maxDistAtQLen: number,
    queryAsciiMask: Uint8Array,
  ): boolean {
    const lowercased = this.storage.getLowercased?.(e.name);

    // Check name match (use pre-computed lowercase)
    const nameLower = this.truncateField(
      lowercased?.name
        ?? e.name.slice(0, FUZZY_SEARCH_LIMITS.MAX_NAME_LENGTH).toLowerCase(),
      FUZZY_SEARCH_LIMITS.MAX_NAME_LENGTH
    );
    if (this.isFuzzyMatchLower(nameLower, queryLower, threshold)) return true;

    // Check type match (use pre-computed lowercase)
    const typeLower = this.truncateField(
      lowercased?.entityType
        ?? e.entityType.slice(0, FUZZY_SEARCH_LIMITS.MAX_NAME_LENGTH).toLowerCase(),
      FUZZY_SEARCH_LIMITS.MAX_NAME_LENGTH
    );
    if (this.isFuzzyMatchLower(typeLower, queryLower, threshold)) return true;

    // Check observations directly without .map() or .split(/\s+/) allocations.
    const cachedObs = lowercased?.observations;
    const rawObs = e.observations;
    const obsCount = cachedObs ? cachedObs.length : rawObs.length;
    const maxObsLen = FUZZY_SEARCH_LIMITS.MAX_OBSERVATION_LENGTH;

    for (let i = 0; i < obsCount; i++) {
      const o = cachedObs
        ? this.truncateField(cachedObs[i], maxObsLen)
        : rawObs[i].slice(0, maxObsLen).toLowerCase();
      if (this.observationFuzzyMatches(o, queryLower, threshold, maxDistAtQLen, queryAsciiMask)) {
        return true;
      }
    }
    return false;
  }

  /**
   * Exact allocation-free equivalent of:
   *   `o.split(/\s+/).some(w => isFuzzyMatchLower(w, q, threshold)) || isFuzzyMatchLower(o, q, threshold)`
   * Assumes `threshold > 0` and `queryLower.length > 0`.
   */
  private observationFuzzyMatches(
    o: string,
    queryLower: string,
    threshold: number,
    maxDistAtQLen: number,
    queryAsciiMask: Uint8Array,
  ): boolean {
    const oLen = o.length;
    // Empty observation or leading/trailing whitespace produces an empty token
    // in `o.split(/\s+/)`, which matches `queryLower.includes('') === true`.
    if (
      oLen === 0 ||
      isWhitespaceCode(o.charCodeAt(0)) ||
      isWhitespaceCode(o.charCodeAt(oLen - 1))
    ) {
      return true;
    }

    // Fast substring check covers full-observation and any-word `s1.includes(queryLower)`.
    if (o.includes(queryLower)) {
      return true;
    }

    const qLen = queryLower.length;

    // Scan whitespace-delimited words in-place.
    let pos = 0;
    while (pos < oLen) {
      while (pos < oLen && isWhitespaceCode(o.charCodeAt(pos))) pos++;
      if (pos >= oLen) break;
      const wordStart = pos;
      while (pos < oLen && !isWhitespaceCode(o.charCodeAt(pos))) pos++;
      const wordLen = pos - wordStart;

      if (wordLen < qLen) {
        // Possible `queryLower.includes(word)` check, gated by ASCII endpoint bitmap.
        const first = o.charCodeAt(wordStart);
        const last = wordLen > 1 ? o.charCodeAt(pos - 1) : first;
        let word: string | undefined;
        if (
          (first >= 128 || queryAsciiMask[first] === 1) &&
          (last >= 128 || queryAsciiMask[last] === 1)
        ) {
          word = o.slice(wordStart, pos);
          if (queryLower.includes(word)) return true;
        }
        if (qLen - wordLen <= maxDistAtQLen) {
          if (word === undefined) word = o.slice(wordStart, pos);
          const distance = levenshteinDistance(word, queryLower, maxDistAtQLen);
          if (1 - distance / qLen >= threshold) return true;
        }
      } else if (wordLen === qLen) {
        // Exact match was already ruled out by `!o.includes(queryLower)`.
        if (maxDistAtQLen > 0) {
          const word = o.slice(wordStart, pos);
          const distance = levenshteinDistance(word, queryLower, maxDistAtQLen);
          if (1 - distance / qLen >= threshold) return true;
        }
      } else {
        // wordLen > qLen: `word.includes(queryLower)` ruled out by `!o.includes(queryLower)`,
        // and `queryLower.includes(word)` is impossible. Only Levenshtein can match.
        const maxDist = Math.floor((1 - threshold) * wordLen + Number.EPSILON * wordLen);
        if (wordLen - qLen <= maxDist) {
          const word = o.slice(wordStart, pos);
          const distance = levenshteinDistance(word, queryLower, maxDist);
          if (1 - distance / wordLen >= threshold) return true;
        }
      }
    }

    // Full-observation match (only needed when `!o.includes(queryLower)`).
    if (oLen < qLen) {
      if (queryLower.includes(o)) return true;
      if (qLen - oLen <= maxDistAtQLen) {
        const distance = levenshteinDistance(o, queryLower, maxDistAtQLen);
        if (1 - distance / qLen >= threshold) return true;
      }
    } else if (oLen === qLen) {
      if (maxDistAtQLen > 0) {
        const distance = levenshteinDistance(o, queryLower, maxDistAtQLen);
        if (1 - distance / qLen >= threshold) return true;
      }
    } else {
      const maxDist = Math.floor((1 - threshold) * oLen + Number.EPSILON * oLen);
      if (oLen - qLen <= maxDist) {
        const distance = levenshteinDistance(o, queryLower, maxDist);
        if (1 - distance / oLen >= threshold) return true;
      }
    }

    return false;
  }

  private truncateField(value: string, maxLength: number): string {
    return value.length > maxLength ? value.slice(0, maxLength) : value;
  }

  /**
   * Check if two already-lowercase strings match with fuzzy logic.
   *
   * OPTIMIZED: Skips toLowerCase() calls when strings are already lowercase.
   *
   * @param s1 - First string (already lowercase)
   * @param s2 - Second string (already lowercase)
   * @param threshold - Similarity threshold (0.0 to 1.0)
   * @returns True if strings match fuzzily
   */
  private isFuzzyMatchLower(s1: string, s2: string, threshold: number = 0.7): boolean {
    if (threshold <= 0) return true;

    // Exact match
    if (s1 === s2) return true;

    // One contains the other
    if (s1.includes(s2) || s2.includes(s1)) return true;

    // Calculate similarity using Levenshtein distance
    const maxLength = Math.max(s1.length, s2.length);
    const maxDistance = Math.floor(
      (1 - threshold) * maxLength + Number.EPSILON * maxLength
    );
    if (Math.abs(s1.length - s2.length) > maxDistance) return false;
    const distance = levenshteinDistance(s1, s2, maxDistance);
    const similarity = 1 - distance / maxLength;

    return similarity >= threshold;
  }

  /**
   * Phase 8: Perform fuzzy search using the worker pool for parallel processing.
   *
   * Splits entities into chunks and processes them in parallel using worker threads.
   * Returns completed worker results when a worker fails or times out. It does
   * not repeat the same unbounded workload synchronously.
   *
   * @param query - Search query
   * @param threshold - Similarity threshold
   * @param entities - Entities to search
   * @returns Array of matched entities
   */
  private async searchWithWorkers(
    query: string,
    threshold: number,
    entities: Entity[]
  ): Promise<Entity[]> {
    try {
      const prepared = entities.map(entity => this.prepareWorkerEntity(entity));
      const textCharacters = prepared.reduce((sum, entity) => sum + entity.nameLower.length +
        (entity.entityTypeLower?.length ?? 0) + entity.observations.reduce((n, obs) => n + obs.length, 0), 0);
      const numWorkers = Math.max(1, Math.min(
        Math.max(1, poolCpus() - 1),
        Math.ceil(entities.length / WORKER_MIN_CHUNK_ENTITIES),
        Math.ceil(textCharacters / WORKER_TARGET_CHARACTERS),
      ));
      // Start only as many workers as the first workload can use. Later larger
      // searches can queue chunks on this pool without oversubscribing the host.
      if (!this.workerPool) {
        const workerThreadOpts = { type: 'module' } as Record<string, unknown>;
        this.workerPool = createThreadPool(this.workerPath, {
          maxWorkers: numWorkers,
          workerType: 'thread',
          workerThreadOpts,
        });
      }
      const chunkSize = Math.max(1, Math.ceil(entities.length / numWorkers));
      const workerInputs: WorkerInput[] = [];
      for (let i = 0; i < prepared.length; i += chunkSize) {
        workerInputs.push({ query, threshold, normalized: true, entities: prepared.slice(i, i + chunkSize) });
      }

      // Execute all chunks in parallel through the pool, with a timeout.
      const WORKER_TIMEOUT_MS = 30000; // 30 seconds
      const settledResults = await Promise.allSettled(
        workerInputs.map(input =>
          this.workerPool!.exec('searchEntities', [input])
            .timeout(WORKER_TIMEOUT_MS) as Promise<MatchResult[]>
        )
      );
      const results: MatchResult[][] = [];
      let failedWorkers = 0;
      for (const result of settledResults) {
        if (result.status === 'fulfilled') {
          results.push(result.value);
        } else {
          failedWorkers++;
        }
      }
      if (failedWorkers > 0) {
        logger.warn(
          `${failedWorkers} of ${settledResults.length} fuzzy search workers failed or timed out; ` +
          'returning partial results without a synchronous retry'
        );
      }

      // Flatten results and extract matched entity names
      const matchedNames = new Set(results.flat().map(r => r.name));

      // Return entities that matched
      return entities.filter(e => matchedNames.has(e.name));
    } catch (error) {
      // Do not defeat worker timeouts by repeating the same workload on the
      // main thread.
      logger.warn(
        `Worker pool execution failed; returning no fuzzy matches: ${
          error instanceof Error ? error.message : String(error)
        }`
      );
      return [];
    }
  }

  /** Build a bounded payload once per immutable storage lowercase record. */
  private prepareWorkerEntity(entity: Entity): WorkerInput['entities'][number] {
    const lower = this.storage.getLowercased(entity.name);
    const cached = lower && this.workerEntityCache.get(lower);
    if (cached && cached.name === entity.name) return cached;
    const prepared = {
      name: entity.name,
      nameLower: this.truncateField(lower?.name ?? entity.name.toLowerCase(), FUZZY_SEARCH_LIMITS.MAX_NAME_LENGTH),
      entityTypeLower: this.truncateField(lower?.entityType ?? entity.entityType.toLowerCase(), FUZZY_SEARCH_LIMITS.MAX_NAME_LENGTH),
      observations: (lower?.observations ?? entity.observations.map(o => o.toLowerCase()))
        .map(o => this.truncateField(o, FUZZY_SEARCH_LIMITS.MAX_OBSERVATION_LENGTH)),
    };
    if (lower) this.workerEntityCache.set(lower, prepared);
    return prepared;
  }

  /**
   * Phase 8: Shutdown the worker pool and clean up resources.
   *
   * Should be called when FuzzySearch is no longer needed.
   */
  async shutdown(): Promise<void> {
    if (this.workerPool) {
      await this.workerPool.terminate();
      this.workerPool = null;
    }
  }
}
