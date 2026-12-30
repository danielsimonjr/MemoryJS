/**
 * Ranked Search
 *
 * TF-IDF relevance-based search with scoring and pre-calculated indexes.
 *
 * @module search/RankedSearch
 */

import { BoundedTopK } from '../utils/boundedTopK.js';
import { borrowGraphView } from '../utils/graphCopy.js';
import type {
  DocumentVector,
  Entity,
  GraphEventType,
  IGraphStorage,
  SearchResult,
  TFIDFIndex,
  TokenizedEntity,
} from '../types/index.js';
import type { GraphEventEmitter } from '../core/GraphEventEmitter.js';
import type { CachePressureCoordinator } from '../utils/CachePressureCoordinator.js';
import { tokenize } from '../utils/index.js';
import { SEARCH_LIMITS } from '../utils/constants.js';
import { evictInsertionOrder } from '../utils/searchCache.js';
import { TFIDFIndexManager } from './TFIDFIndexManager.js';
import { getFtsCandidateNames, type FtsOwner } from './ftsCandidates.js';
import { SearchFilterChain, type SearchFilters } from './SearchFilterChain.js';
import type { IndexHealthSnapshot } from '../utils/IIndexHealth.js';
import type { GraphRankPrior } from './GraphRankPrior.js';

/**
 * Sum of term frequencies per document vector. TF-IDF index updates replace
 * the DocumentVector object instead of mutating `terms`, so a keyed WeakMap
 * never serves a stale total.
 */
const totalTermsCache = new WeakMap<DocumentVector, number>();

function totalTermsOf(docVector: DocumentVector): number {
  let total = totalTermsCache.get(docVector);
  if (total === undefined) {
    let sum = 0;
    const terms = docVector.terms;
    for (const key in terms) {
      if (Object.hasOwn(terms, key)) {
        sum += terms[key];
      }
    }
    total = sum;
    totalTermsCache.set(docVector, total);
  }
  return total;
}

/** Internal extension of {@link TokenizedEntity} carrying precomputed term counts. */
interface CachedTokenizedEntity extends TokenizedEntity {
  /** Exact term counts for O(1) TF calculation (bit-identical to `count / tokens.length`). */
  termFreqs: Map<string, number>;
}

/** Scored candidate retained prior to top-K selection and deferred matchedFields construction. */
interface ScoredCandidate {
  entity: Entity;
  score: number;
  order: number;
  docVector?: DocumentVector;
}

/**
 * Events that can change entity text content or corpus membership — the two
 * things the fallback token cache derives from. Relation events are
 * deliberately excluded (relations never feed tokenization).
 */
const TOKEN_CACHE_INVALIDATING_EVENTS: readonly GraphEventType[] = [
  'entity:created',
  'entity:updated',
  'entity:deleted',
  'entity:renamed',
  'observation:added',
  'observation:deleted',
  'graph:saved',
  'graph:loaded',
];

/**
 * Performs TF-IDF ranked search with optional pre-calculated indexes.
 */
export class RankedSearch {
  readonly name: string;
  private indexManager: TFIDFIndexManager | null = null;

  /**
   * Optional graph-connectivity prior. When set with a positive boost, final
   * scores are multiplied by `(1 + boost * normalizedPageRank)`. Default off.
   */
  private graphPrior: GraphRankPrior | null = null;
  private graphBoost: number = 0;

  /**
   * Phase 4 Sprint 2: Fallback token cache for entities.
   * Maps entity name -> pre-tokenized entity data.
   * Invalidated when graph changes (detected by generation or entity count mismatch).
   */
  private fallbackTokenCache: Map<string, TokenizedEntity> = new Map();
  private cachedEntityCount: number = 0;
  private cachedEntityNames: string | null = null;

  /**
   * Cached unfiltered eligible corpus and inverted postings built alongside
   * `fallbackTokenCache` when event-driven invalidation is active. Avoids
   * rescanning all N documents and recomputing IDF across all token sets on
   * repeated warm searches.
   */
  private fallbackCorpusDocs: CachedTokenizedEntity[] | null = null;
  private fallbackCorpusPostings: Map<string, number[]> | null = null;
  private fallbackCorpusValid: boolean = false;

  /**
   * S1 optimization: event-driven token-cache invalidation.
   *
   * When the storage exposes a GraphEventEmitter (both first-party backends
   * do), `mutationGeneration` is bumped on every event that can change
   * entity text or corpus membership, and the per-query cache check becomes
   * an O(1) generation comparison instead of building an O(N) `namesKey`
   * string. When no emitter is available (e.g. minimal test doubles), the
   * legacy count + namesKey check is kept unchanged as a fallback.
   *
   * The event-driven path is also *more* correct than namesKey: an
   * observation-only update leaves the name set unchanged (namesKey would
   * serve stale tokens) but bumps the generation here.
   */
  private mutationGeneration: number = 0;
  private tokenCacheGeneration: number = -1;
  private eventDriven: boolean;
  private eventUnsubscribers: Array<() => void> = [];

  constructor(
    private storage: IGraphStorage,
    storageDir?: string,
    private cachePressure?: CachePressureCoordinator,
    cacheName: string = 'search-ranked-tokens',
  ) {
    this.name = cacheName;
    this.cachePressure?.register(this);
    // Initialize index manager if storage directory is provided
    if (storageDir) {
      this.indexManager = new TFIDFIndexManager(storageDir);
    }

    // Subscribe for cheap generation-based token-cache invalidation when the
    // storage exposes an event emitter (guarded so structural test doubles
    // without `.events` keep working via the namesKey fallback).
    const events = (storage as { events?: GraphEventEmitter }).events;
    if (events && typeof events.on === 'function') {
      const bump = (): void => {
        this.mutationGeneration++;
      };
      for (const eventType of TOKEN_CACHE_INVALIDATING_EVENTS) {
        this.eventUnsubscribers.push(events.on(eventType, bump));
      }
      this.eventDriven = true;
    } else {
      this.eventDriven = false;
    }
  }

  /**
   * Unsubscribe from storage events. The instance remains usable — cache
   * invalidation reverts to the legacy count + namesKey comparison so
   * searches after a dispose never serve tokens for a changed entity set.
   */
  dispose(): void {
    for (const unsubscribe of this.eventUnsubscribers) {
      unsubscribe();
    }
    this.eventUnsubscribers = [];
    this.eventDriven = false;
    // Force the fallback comparison to treat the next search as cold.
    this.clearTokenCache();
    this.cachedEntityNames = null;
  }

  /**
   * Attach (or detach) a graph-connectivity prior for score boosting.
   *
   * When both a prior and a positive boost are set, `searchNodesRanked`
   * multiplies each result's score by `(1 + boost * normalizedPageRank)`
   * and re-sorts. A boost of 0 (the default) disables the behavior entirely.
   *
   * @param prior - GraphRankPrior instance, or null to detach
   * @param boost - Multiplicative boost factor (default 0 = off)
   * @experimental
   */
  setGraphPrior(prior: GraphRankPrior | null, boost: number = 0): void {
    this.graphPrior = prior;
    this.graphBoost = Number.isFinite(boost) && boost > 0 ? boost : 0;
  }

  /**
   * Phase 4 Sprint 2: Clear the fallback token cache.
   * Called when graph changes are detected or explicitly by external code.
   */
  clearTokenCache(): void {
    this.fallbackTokenCache.clear();
    this.cachedEntityCount = 0;
    this.fallbackCorpusDocs = null;
    this.fallbackCorpusPostings = null;
    this.fallbackCorpusValid = false;
  }

  /** Tokenized-document entry count for cache-pressure coordination. */
  currentEntries(): number {
    return this.fallbackTokenCache.size;
  }

  /** Evict oldest tokenized documents using Map insertion order. */
  evictTo(targetEntries: number): void {
    const before = this.fallbackTokenCache.size;
    evictInsertionOrder(this.fallbackTokenCache, targetEntries);
    if (this.fallbackTokenCache.size !== before) {
      this.fallbackCorpusValid = false;
      this.fallbackCorpusDocs = null;
      this.fallbackCorpusPostings = null;
    }
  }

  /**
   * Surface the underlying TF-IDF index manager's health. Returns a
   * 'not configured' snapshot when no storageDir was provided to the
   * constructor (in which case there is no on-disk TF-IDF index).
   */
  getIndexHealth(): IndexHealthSnapshot {
    if (!this.indexManager) {
      return {
        name: 'tfidf',
        initialized: false,
        documentCount: 0,
        warnings: ['no storageDir provided to RankedSearch; TF-IDF index disabled'],
      };
    }
    return this.indexManager.health();
  }

  /**
   * Initialize and build the TF-IDF index for fast searches.
   *
   * Should be called after graph changes to keep index up-to-date.
   */
  async buildIndex(): Promise<void> {
    if (!this.indexManager) {
      throw new Error('Index manager not initialized. Provide storageDir to constructor.');
    }

    const graph = await this.readGraphForIndexing();
    await this.indexManager.buildIndex(graph);
    await this.indexManager.saveIndex();
  }

  /**
   * Update the index incrementally after entity changes.
   *
   * @param changedEntityNames - Names of entities that were created, updated, or deleted
   */
  async updateIndex(changedEntityNames: Set<string>): Promise<void> {
    if (!this.indexManager) {
      return; // No index manager, skip
    }

    const graph = await this.readGraphForIndexing();
    await this.indexManager.updateIndex(graph, changedEntityNames);
    await this.indexManager.saveIndex();
  }

  /**
   * Read the live cached graph when available (avoiding full-graph deep-copy &
   * freeze), falling back to `loadGraph()` for minimal storage doubles.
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

  private async readGraphForIndexing() {
    const storage = this.storage;
    if (typeof storage.ensureLoaded === 'function') {
      await storage.ensureLoaded();
      const cached = storage.cachedGraph;
      if (cached) return cached;
    }
    return storage.loadGraph();
  }

  /**
   * Load the TF-IDF index from disk if available.
   */
  private async ensureIndexLoaded(): Promise<TFIDFIndex | undefined> {
    if (!this.indexManager) {
      return undefined;
    }

    // Return cached index if already loaded
    const cached = this.indexManager.getIndexForSearch();
    if (cached) {
      return cached;
    }

    // Try to load from disk
    return await this.indexManager.loadIndex();
  }

  /**
   * Search with TF-IDF relevance ranking.
   *
   * Uses pre-calculated index if available, falls back to on-the-fly calculation.
   *
   * @param query - Search query
   * @param tags - Optional tags filter
   * @param minImportance - Optional minimum importance
   * @param maxImportance - Optional maximum importance
   * @param limit - Maximum results to return (default 50, max 200)
   * @param projectId - Optional project scope filter
   * @returns Array of search results sorted by relevance
   */
  async searchNodesRanked(
    query: string,
    tags?: string[],
    minImportance?: number,
    maxImportance?: number,
    limit: number = SEARCH_LIMITS.DEFAULT,
    projectId?: string
  ): Promise<SearchResult[]> {
    // Enforce maximum search limit
    const effectiveLimit = Math.min(limit, SEARCH_LIMITS.MAX);
    const cap = Number.isFinite(effectiveLimit) ? Math.max(0, Math.floor(effectiveLimit)) : 0;
    const queryTerms = tokenize(query);
    if (cap === 0 || queryTerms.length === 0) {
      return [];
    }

    const { entities, fromLiveCache } = await this.readEntities();
    if (entities.length === 0) return [];

    // The lookup runs with this search as `this` and reads its `storage` field.
    const ftsCandidateNames = await getFtsCandidateNames.call(
      this as unknown as FtsOwner,
      query,
      entities.length,
      false,
    );
    if (ftsCandidateNames?.size === 0) return [];

    const preFilters: SearchFilters = { tags, minImportance, maxImportance };
    const index = await this.ensureIndexLoaded();

    const prior = this.graphPrior;
    const boost = this.graphBoost;
    const useBoost = prior !== null && boost > 0;
    const matches: ScoredCandidate[] = [];
    const lexical = new BoundedTopK<ScoredCandidate>(
      cap,
      (a, b) => b.score - a.score || a.order - b.order,
    );
    const collect = useBoost
      ? (candidate: ScoredCandidate) => matches.push(candidate)
      : (candidate: ScoredCandidate) => lexical.add(candidate);

    if (index) {
      this.searchWithIndex(
        entities,
        preFilters,
        projectId,
        ftsCandidateNames,
        queryTerms,
        index,
        collect,
      );
    } else {
      this.searchWithoutIndex(
        entities,
        preFilters,
        projectId,
        ftsCandidateNames,
        queryTerms,
        collect,
      );
    }

    let winners: ScoredCandidate[];
    if (!useBoost) {
      winners = lexical.sorted();
    } else if (matches.length === 0) {
      return [];
    } else {
      const priors = await prior.getScores(matches.map(m => m.entity.name));
      // Equal boosted scores retain lexical rank, then corpus order.
      const top = new BoundedTopK<{ candidate: ScoredCandidate; score: number }>(
        cap,
        (a, b) =>
          b.score - a.score ||
          b.candidate.score - a.candidate.score ||
          a.candidate.order - b.candidate.order,
      );
      for (let i = 0; i < matches.length; i++) {
        const candidate = matches[i];
        const boostedScore =
          candidate.score * (1 + boost * (priors.get(candidate.entity.name) ?? 0));
        top.add({ candidate, score: boostedScore });
      }
      winners = top.sorted().map(({ candidate, score }) => ({ ...candidate, score }));
    }

    const results = new Array<SearchResult>(winners.length);
    for (let i = 0; i < winners.length; i++) {
      const { entity: live, score, docVector } = winners[i];
      const entity = fromLiveCache ? borrowGraphView(live) : live;
      const matchedFields = docVector
        ? this.matchedFieldsForIndexed(entity, queryTerms, docVector)
        : this.matchedFieldsForFallback(entity, queryTerms);
      results[i] = { entity, score, matchedFields };
    }
    return results;
  }

  /**
   * Search using pre-calculated TF-IDF index (fast path).
   * Uses inverted postings when selective, and defers `matchedFields`
   * construction to only the final top-K hits.
   */
  private searchWithIndex(
    entities: readonly Entity[],
    preFilters: SearchFilters,
    projectId: string | undefined,
    ftsCandidateNames: Set<string> | null,
    queryTerms: string[],
    index: TFIDFIndex,
    collect: (candidate: ScoredCandidate) => void,
  ): void {
    // Hoist per-term IDF lookup once per query.
    const idfByTerm = new Map<string, number>();
    const activeUniqueTerms: string[] = [];
    for (let i = 0; i < queryTerms.length; i++) {
      const term = queryTerms[i];
      if (idfByTerm.has(term)) continue;
      const idf = index.idf.get(term) || 0;
      idfByTerm.set(term, idf);
      if (idf > 0) activeUniqueTerms.push(term);
    }
    if (activeUniqueTerms.length === 0) return;

    const passesPreFilters = SearchFilterChain.createMatcher(preFilters, entities);
    const postings = this.indexManager?.getPostingsForSearch();
    const docOrder = this.indexManager?.getDocumentOrderForSearch();
    const canLookupByName = typeof this.storage.getEntityByName === 'function';

    let postingSize = 0;
    if (postings) {
      for (let i = 0; i < activeUniqueTerms.length; i++) {
        postingSize += postings.get(activeUniqueTerms[i])?.size ?? 0;
      }
      if (postingSize === 0) return;
    }

    const usePostings =
      postings !== undefined &&
      canLookupByName &&
      (ftsCandidateNames !== null || postingSize < entities.length / 2);

    if (usePostings) {
      let names: Iterable<string>;
      if (ftsCandidateNames !== null && ftsCandidateNames.size < postingSize) {
        names = ftsCandidateNames;
      } else if (activeUniqueTerms.length === 1 && ftsCandidateNames === null) {
        names = postings.get(activeUniqueTerms[0]) ?? [];
      } else {
        const union = new Set<string>();
        for (let i = 0; i < activeUniqueTerms.length; i++) {
          const posting = postings.get(activeUniqueTerms[i]);
          if (!posting) continue;
          for (const name of posting) {
            if (ftsCandidateNames === null || ftsCandidateNames.has(name)) {
              union.add(name);
            }
          }
        }
        names = union;
      }

      for (const name of names) {
        const docVector = index.documents.get(name);
        if (!docVector) continue;

        const totalTerms = totalTermsOf(docVector);
        if (totalTerms === 0) continue;

        const entity = this.storage.getEntityByName(name);
        if (!entity) continue;
        if (projectId !== undefined && entity.projectId !== projectId) continue;
        if (!passesPreFilters(entity)) continue;

        let totalScore = 0;
        const terms = docVector.terms;
        for (let i = 0; i < queryTerms.length; i++) {
          const term = queryTerms[i];
          const termCount = terms[term] || 0;
          if (termCount === 0) continue;
          const idf = idfByTerm.get(term) || 0;
          totalScore += (termCount / totalTerms) * idf;
        }

        if (totalScore > 0) {
          collect({
            entity,
            score: totalScore,
            order: docOrder?.get(name) ?? 0,
            docVector,
          });
        }
      }
      return;
    }

    // Dense path or minimal storage double without getEntityByName.
    for (let i = 0; i < entities.length; i++) {
      const entity = entities[i];
      if (ftsCandidateNames !== null && !ftsCandidateNames.has(entity.name)) continue;
      if (projectId !== undefined && entity.projectId !== projectId) continue;
      if (!passesPreFilters(entity)) continue;

      const docVector = index.documents.get(entity.name);
      if (!docVector) continue;

      const totalTerms = totalTermsOf(docVector);
      if (totalTerms === 0) continue;

      let totalScore = 0;
      const terms = docVector.terms;
      for (let t = 0; t < queryTerms.length; t++) {
        const term = queryTerms[t];
        const termCount = terms[term] || 0;
        if (termCount === 0) continue;
        const idf = idfByTerm.get(term) || 0;
        totalScore += (termCount / totalTerms) * idf;
      }

      if (totalScore > 0) {
        collect({ entity, score: totalScore, order: i, docVector });
      }
    }
  }

  /**
   * Search without index (on-the-fly calculation, cached token + posting path).
   *
   * Maintains precomputed per-document term-frequency maps and, for unfiltered
   * event-driven corpora, an inverted posting index so warm searches score
   * only documents containing at least one query term with positive IDF.
   * Produces bit-identical scores to the reference TF-IDF formula.
   */
  private searchWithoutIndex(
    entities: readonly Entity[],
    preFilters: SearchFilters,
    projectId: string | undefined,
    ftsCandidateNames: Set<string> | null,
    queryTerms: string[],
    collect: (candidate: ScoredCandidate) => void,
  ): void {
    const hasExplicitPreFilters = Boolean(
      (preFilters.tags && preFilters.tags.length > 0) ||
      preFilters.minImportance !== undefined ||
      preFilters.maxImportance !== undefined,
    );

    if (this.eventDriven) {
      if (this.mutationGeneration !== this.tokenCacheGeneration) {
        this.clearTokenCache();
        this.tokenCacheGeneration = this.mutationGeneration;
      }

      // Warm unfiltered corpus fast path: reuse pre-filtered docs + postings.
      if (!hasExplicitPreFilters) {
        let docs = this.fallbackCorpusValid ? this.fallbackCorpusDocs : null;
        let postings = this.fallbackCorpusValid ? this.fallbackCorpusPostings : null;
        if (!docs || !postings) {
          const candidateEntities = SearchFilterChain.applyFilters(entities, preFilters);
          docs = new Array<CachedTokenizedEntity>(candidateEntities.length);
          postings = new Map<string, number[]>();
          let addedNew = false;

          for (let i = 0; i < candidateEntities.length; i++) {
            const e = candidateEntities[i];
            let tokenized = this.getCachedTokenized(e);
            if (!tokenized) {
              tokenized = this.buildTokenizedEntity(e);
              this.fallbackTokenCache.set(e.name, tokenized);
              addedNew = true;
            }
            docs[i] = tokenized;
            for (const term of tokenized.termFreqs.keys()) {
              let list = postings.get(term);
              if (!list) {
                list = [i];
                postings.set(term, list);
              } else {
                list.push(i);
              }
            }
          }

          this.fallbackCorpusDocs = docs;
          this.fallbackCorpusPostings = postings;
          this.fallbackCorpusValid = true;
          if (addedNew) {
            this.cachePressure?.evictIfOverBudget();
          }
        }

        this.scoreFallbackWithPostings(docs, postings, projectId, ftsCandidateNames, queryTerms, collect);
        return;
      }
    }

    // Filtered corpus or non-event-driven fallback storage.
    const candidateEntities = SearchFilterChain.applyFilters(entities, preFilters);
    if (candidateEntities.length === 0) return;

    if (!this.eventDriven) {
      // Legacy fallback (storage without an event emitter): check both count
      // and entity name set to detect renames/replacements.
      const namesKey = candidateEntities.map(e => e.name).join('\0');
      if (
        candidateEntities.length !== this.cachedEntityCount ||
        namesKey !== this.cachedEntityNames
      ) {
        this.clearTokenCache();
        this.cachedEntityCount = candidateEntities.length;
        this.cachedEntityNames = namesKey;
      }
    }

    const docs = new Array<CachedTokenizedEntity>(candidateEntities.length);
    let addedNew = false;
    for (let i = 0; i < candidateEntities.length; i++) {
      const e = candidateEntities[i];
      let tokenized = this.getCachedTokenized(e);
      if (!tokenized) {
        tokenized = this.buildTokenizedEntity(e);
        this.fallbackTokenCache.set(e.name, tokenized);
        addedNew = true;
      }
      docs[i] = tokenized;
    }
    if (addedNew) {
      this.cachePressure?.evictIfOverBudget();
    }

    // Compute corpus IDF per unique query term once across all corpus docs.
    const totalDocs = docs.length;
    const idfByTerm = new Map<string, number>();
    let hasPositiveIdf = false;
    for (let t = 0; t < queryTerms.length; t++) {
      const term = queryTerms[t];
      if (idfByTerm.has(term)) continue;
      let docsWithTerm = 0;
      for (let i = 0; i < totalDocs; i++) {
        if (docs[i].termFreqs.has(term)) {
          docsWithTerm++;
        }
      }
      const idf = docsWithTerm > 0 ? Math.log(totalDocs / docsWithTerm) : 0;
      idfByTerm.set(term, idf);
      if (idf > 0) hasPositiveIdf = true;
    }
    if (!hasPositiveIdf) return;

    for (let i = 0; i < totalDocs; i++) {
      const doc = docs[i];
      const entity = doc.entity;
      if (ftsCandidateNames !== null && !ftsCandidateNames.has(entity.name)) continue;
      if (projectId !== undefined && entity.projectId !== projectId) continue;

      const tokenCount = doc.tokens.length;
      if (tokenCount === 0) continue;

      let totalScore = 0;
      const termFreqs = doc.termFreqs;
      for (let t = 0; t < queryTerms.length; t++) {
        const term = queryTerms[t];
        const count = termFreqs.get(term);
        if (count !== undefined) {
          const idf = idfByTerm.get(term) ?? 0;
          totalScore += (count / tokenCount) * idf;
        }
      }

      if (totalScore > 0) {
        collect({ entity, score: totalScore, order: i });
      }
    }
  }

  /**
   * Score fallback documents using precomputed corpus postings.
   * Visits only documents containing at least one query term with positive IDF
   * on selective queries while preserving exact IEEE-754 scores and tie order.
   */
  private scoreFallbackWithPostings(
    docs: CachedTokenizedEntity[],
    postings: Map<string, number[]>,
    projectId: string | undefined,
    ftsCandidateNames: Set<string> | null,
    queryTerms: string[],
    collect: (candidate: ScoredCandidate) => void,
  ): void {
    const totalDocs = docs.length;
    if (totalDocs === 0) return;

    const idfByTerm = new Map<string, number>();
    const activeUniqueTerms: string[] = [];
    let postingSize = 0;

    for (let t = 0; t < queryTerms.length; t++) {
      const term = queryTerms[t];
      if (idfByTerm.has(term)) continue;
      const list = postings.get(term);
      const df = list ? list.length : 0;
      const idf = df > 0 ? Math.log(totalDocs / df) : 0;
      idfByTerm.set(term, idf);
      if (idf > 0) {
        activeUniqueTerms.push(term);
        postingSize += df;
      }
    }

    if (activeUniqueTerms.length === 0 || postingSize === 0) return;

    const scoreDocAt = (docIdx: number): void => {
      const doc = docs[docIdx];
      const entity = doc.entity;
      if (ftsCandidateNames !== null && !ftsCandidateNames.has(entity.name)) return;
      if (projectId !== undefined && entity.projectId !== projectId) return;

      const tokenCount = doc.tokens.length;
      if (tokenCount === 0) return;

      let totalScore = 0;
      const termFreqs = doc.termFreqs;
      for (let t = 0; t < queryTerms.length; t++) {
        const term = queryTerms[t];
        const count = termFreqs.get(term);
        if (count !== undefined) {
          const idf = idfByTerm.get(term) ?? 0;
          totalScore += (count / tokenCount) * idf;
        }
      }

      if (totalScore > 0) {
        collect({ entity, score: totalScore, order: docIdx });
      }
    };

    if (postingSize < totalDocs / 2) {
      if (activeUniqueTerms.length === 1) {
        const list = postings.get(activeUniqueTerms[0])!;
        for (let i = 0; i < list.length; i++) {
          scoreDocAt(list[i]);
        }
      } else {
        const seen = new Set<number>();
        for (let t = 0; t < activeUniqueTerms.length; t++) {
          const list = postings.get(activeUniqueTerms[t])!;
          for (let i = 0; i < list.length; i++) {
            const idx = list[i];
            if (seen.has(idx)) continue;
            seen.add(idx);
            scoreDocAt(idx);
          }
        }
      }
      return;
    }

    for (let i = 0; i < totalDocs; i++) {
      scoreDocAt(i);
    }
  }

  private getCachedTokenized(entity: Entity): CachedTokenizedEntity | undefined {
    const cached = this.fallbackTokenCache.get(entity.name) as CachedTokenizedEntity | undefined;
    if (cached && cached.termFreqs instanceof Map) {
      return cached;
    }
    return undefined;
  }

  private buildTokenizedEntity(entity: Entity): CachedTokenizedEntity {
    const text = [entity.name, entity.entityType, ...entity.observations].join(' ');
    const tokens = tokenize(text);
    const termFreqs = new Map<string, number>();
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      termFreqs.set(tok, (termFreqs.get(tok) ?? 0) + 1);
    }
    return {
      entity,
      text,
      tokens,
      tokenSet: new Set(termFreqs.keys()),
      termFreqs,
    };
  }

  /**
   * Build `matchedFields` for a returned indexed search hit only.
   * Mirrors the original indexed-search behavior: only terms with non-zero
   * document frequency contribute, using storage lowercase cache when aligned.
   */
  private matchedFieldsForIndexed(
    entity: Entity,
    queryTerms: string[],
    docVector: DocumentVector,
  ): SearchResult['matchedFields'] {
    const cached = this.storage.getLowercased?.(entity.name);
    const lowercased =
      cached && cached.observations.length === entity.observations.length ? cached : undefined;
    const nameLower = lowercased ? lowercased.name : entity.name.toLowerCase();
    const typeLower = lowercased ? lowercased.entityType : entity.entityType.toLowerCase();
    const matchedFields: SearchResult['matchedFields'] = {};

    for (let i = 0; i < queryTerms.length; i++) {
      const term = queryTerms[i];
      if ((docVector.terms[term] || 0) === 0) continue;
      if (nameLower.includes(term)) {
        matchedFields.name = true;
      }
      if (typeLower.includes(term)) {
        matchedFields.entityType = true;
      }
      const matchedObs = lowercased
        ? entity.observations.filter((_, idx) => lowercased.observations[idx].includes(term))
        : entity.observations.filter(o => o.toLowerCase().includes(term));
      if (matchedObs.length > 0) {
        matchedFields.observations = matchedObs;
      }
    }
    return matchedFields;
  }

  /**
   * Build `matchedFields` for a returned fallback search hit only.
   * Uses storage lowercase cache when aligned to avoid repeated lowercasing.
   */
  private matchedFieldsForFallback(
    entity: Entity,
    queryTerms: string[],
  ): SearchResult['matchedFields'] {
    const cached = this.storage.getLowercased?.(entity.name);
    const lowercased =
      cached && cached.observations.length === entity.observations.length ? cached : undefined;
    const nameLower = lowercased ? lowercased.name : entity.name.toLowerCase();
    const typeLower = lowercased ? lowercased.entityType : entity.entityType.toLowerCase();
    const matchedFields: SearchResult['matchedFields'] = {};

    for (let i = 0; i < queryTerms.length; i++) {
      const term = queryTerms[i];
      if (nameLower.includes(term)) {
        matchedFields.name = true;
      }
      if (typeLower.includes(term)) {
        matchedFields.entityType = true;
      }
      const matchedObs = lowercased
        ? entity.observations.filter((_, idx) => lowercased.observations[idx].includes(term))
        : entity.observations.filter(o => o.toLowerCase().includes(term));
      if (matchedObs.length > 0) {
        matchedFields.observations = matchedObs;
      }
    }
    return matchedFields;
  }
}
