/**
 * BM25 Search
 *
 * BM25 (Best Matching 25) relevance scoring algorithm for lexical search.
 * Provides improved ranking over TF-IDF by incorporating document length normalization.
 *
 * Phase 12 Sprint 3: Search Algorithm Optimization
 *
 * @module search/BM25Search
 */

import type { Entity, IGraphStorage, SearchResult } from '../types/index.js';
import { SEARCH_LIMITS } from '../utils/constants.js';
import { BoundedTopK } from '../utils/boundedTopK.js';
import { borrowGraphView } from '../utils/graphCopy.js';
import { getFtsCandidateNames, type FtsOwner } from './ftsCandidates.js';

/**
 * ASCII lookup table matching `/\w/` (`[A-Za-z0-9_]`) after `toLowerCase()`.
 * Enables single-pass tokenization without intermediate regex `.replace()`,
 * `.split()`, or `.filter()` allocations while staying bit-identical to
 * `utils/searchAlgorithms.tokenize()`.
 */
const IS_WORD_CHAR = new Uint8Array(128);
for (let c = 0x30; c <= 0x39; c++) IS_WORD_CHAR[c] = 1; // 0-9
for (let c = 0x61; c <= 0x7a; c++) IS_WORD_CHAR[c] = 1; // a-z
IS_WORD_CHAR[0x5f] = 1; // _

/**
 * Common English stopwords to filter from queries and documents.
 * These words are too common to provide meaningful ranking signal.
 */
export const STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from',
  'has', 'he', 'in', 'is', 'it', 'its', 'of', 'on', 'or', 'that',
  'the', 'to', 'was', 'were', 'will', 'with', 'you', 'your',
  'this', 'but', 'they', 'have', 'had', 'what', 'when', 'where',
  'who', 'which', 'why', 'how', 'all', 'each', 'every', 'both',
  'few', 'more', 'most', 'other', 'some', 'such', 'no', 'not',
  'only', 'own', 'same', 'so', 'than', 'too', 'very', 'can',
  'just', 'should', 'now', 'also', 'being', 'been', 'would',
  'could', 'into', 'over', 'after', 'before', 'between', 'under',
  'again', 'then', 'once', 'here', 'there', 'any', 'about',
]);

/**
 * BM25 index entry for a single document.
 */
export interface BM25DocumentEntry {
  /** Entity name */
  entityName: string;
  /** Term frequencies in this document */
  termFreqs: Map<string, number>;
  /** Total number of tokens in document */
  docLength: number;
}

/**
 * BM25 index structure.
 */
export interface BM25Index {
  /** Document entries keyed by entity name */
  documents: Map<string, BM25DocumentEntry>;
  /** Document frequency for each term (number of docs containing term) */
  documentFrequency: Map<string, number>;
  /** Average document length */
  avgDocLength: number;
  /** Total number of documents */
  totalDocs: number;
}

/**
 * BM25 configuration parameters.
 */
export interface BM25Config {
  /** Term frequency saturation parameter (default: 1.2) */
  k1: number;
  /** Length normalization parameter (default: 0.75) */
  b: number;
}

/**
 * Default BM25 parameters based on research recommendations.
 */
export const DEFAULT_BM25_CONFIG: BM25Config = {
  k1: 1.2,
  b: 0.75,
};

/**
 * BM25 Search implementation.
 *
 * BM25 improves over TF-IDF by:
 * 1. Saturating term frequency - prevents long documents from dominating
 * 2. Document length normalization - accounts for varying document sizes
 *
 * Formula:
 * score(D,Q) = sum_i( IDF(qi) * (f(qi,D) * (k1 + 1)) / (f(qi,D) + k1 * (1 - b + b * |D|/avgdl)) )
 *
 * Where:
 * - f(qi,D) is the term frequency of qi in document D
 * - |D| is the length of document D
 * - avgdl is the average document length
 * - k1 and b are free parameters
 *
 * @example
 * ```typescript
 * const bm25 = new BM25Search(storage);
 * await bm25.buildIndex();
 * const results = await bm25.search('machine learning');
 * ```
 */
export class BM25Search {
  private index: BM25Index | null = null;
  private config: BM25Config;
  private postings = new Map<string, string[]>();
  private documentOrder = new Map<string, number>();
  private nextOrder = 0;

  constructor(
    private storage: IGraphStorage,
    config: Partial<BM25Config> = {}
  ) {
    this.config = { ...DEFAULT_BM25_CONFIG, ...config };
  }

  /**
   * Scan a pre-lowercased string for `[a-z0-9_]+` tokens, skipping stopwords
   * inline and updating `termFreqs` and `postings` (plus `documentFrequency`
   * when provided for incremental inserts) in one pass with zero intermediate arrays.
   */
  private scanFieldIntoIndex(
    lower: string,
    entityName: string,
    termFreqs: Map<string, number>,
    documentFrequency: Map<string, number> | null,
  ): number {
    const len = lower.length;
    const postings = this.postings;
    let count = 0;
    let i = 0;
    while (i < len) {
      while (i < len) {
        const c = lower.charCodeAt(i);
        if (c < 128 && IS_WORD_CHAR[c] === 1) break;
        i++;
      }
      if (i >= len) break;
      const start = i;
      while (i < len) {
        const c = lower.charCodeAt(i);
        if (c >= 128 || IS_WORD_CHAR[c] === 0) break;
        i++;
      }
      const token = lower.slice(start, i);
      if (STOPWORDS.has(token)) continue;
      count++;
      const prev = termFreqs.get(token);
      if (prev === undefined) {
        termFreqs.set(token, 1);
        let posting = postings.get(token);
        if (posting === undefined) {
          posting = [entityName];
          postings.set(token, posting);
        } else {
          posting.push(entityName);
        }
        if (documentFrequency !== null) {
          documentFrequency.set(token, posting.length);
        }
      } else {
        termFreqs.set(token, prev + 1);
      }
    }
    return count;
  }

  /** Index one entity's fields directly into term frequencies and postings. */
  private indexEntity(
    entity: { name: string; entityType: string; observations: readonly string[] },
    documentFrequency: Map<string, number> | null,
  ): BM25DocumentEntry {
    const entityName = entity.name;
    this.documentOrder.set(entityName, this.nextOrder++);
    const termFreqs = new Map<string, number>();

    const cached = this.storage.getLowercased?.(entityName);
    const lower =
      cached && cached.observations.length === entity.observations.length ? cached : undefined;

    let docLength = 0;
    if (lower) {
      docLength += this.scanFieldIntoIndex(lower.name, entityName, termFreqs, documentFrequency);
      docLength += this.scanFieldIntoIndex(lower.entityType, entityName, termFreqs, documentFrequency);
      const obs = lower.observations;
      for (let j = 0; j < obs.length; j++) {
        docLength += this.scanFieldIntoIndex(obs[j], entityName, termFreqs, documentFrequency);
      }
    } else {
      docLength += this.scanFieldIntoIndex(entity.name.toLowerCase(), entityName, termFreqs, documentFrequency);
      docLength += this.scanFieldIntoIndex(entity.entityType.toLowerCase(), entityName, termFreqs, documentFrequency);
      const obs = entity.observations;
      for (let j = 0; j < obs.length; j++) {
        docLength += this.scanFieldIntoIndex(obs[j].toLowerCase(), entityName, termFreqs, documentFrequency);
      }
    }

    return { entityName, termFreqs, docLength };
  }

  /**
   * Get the current configuration.
   */
  getConfig(): BM25Config {
    return { ...this.config };
  }

  /**
   * Update configuration parameters.
   *
   * @param config - New configuration values
   */
  setConfig(config: Partial<BM25Config>): void {
    this.config = { ...this.config, ...config };
  }

  /**
   * Tokenize text into lowercase terms with stopword filtering.
   *
   * @param text - Text to tokenize
   * @param filterStopwords - Whether to filter stopwords (default: true)
   * @returns Array of lowercase tokens
   */
  tokenize(text: string, filterStopwords: boolean = true): string[] {
    const lower = text.toLowerCase();
    const len = lower.length;
    const tokens: string[] = [];
    let i = 0;
    while (i < len) {
      while (i < len) {
        const c = lower.charCodeAt(i);
        if (c < 128 && IS_WORD_CHAR[c] === 1) break;
        i++;
      }
      if (i >= len) break;
      const start = i;
      while (i < len) {
        const c = lower.charCodeAt(i);
        if (c >= 128 || IS_WORD_CHAR[c] === 0) break;
        i++;
      }
      const token = lower.slice(start, i);
      if (!filterStopwords || !STOPWORDS.has(token)) {
        tokens.push(token);
      }
    }
    return tokens;
  }

  /**
   * Build the BM25 index from the current graph.
   *
   * Should be called after significant graph changes.
   */
  async buildIndex(): Promise<void> {
    let entities: readonly Entity[];
    if (typeof this.storage.ensureLoaded === 'function') {
      await this.storage.ensureLoaded();
      const cached = this.storage.cachedGraph;
      entities = Array.isArray(cached?.entities)
        ? cached.entities
        : (await this.storage.loadGraph()).entities;
    } else {
      entities = (await this.storage.loadGraph()).entities;
    }

    this.postings.clear();
    this.documentOrder.clear();
    this.nextOrder = 0;
    const documents = new Map<string, BM25DocumentEntry>();
    let totalDocLength = 0;

    // Single pass: tokenize each entity's fields directly into termFreqs and postings
    for (let i = 0; i < entities.length; i++) {
      const entity = entities[i];
      const entry = this.indexEntity(entity, null);
      documents.set(entity.name, entry);
      totalDocLength += entry.docLength;
    }

    // Derive documentFrequency in one pass over unique terms instead of per token-doc pair
    const documentFrequency = new Map<string, number>();
    for (const [term, list] of this.postings) {
      documentFrequency.set(term, list.length);
    }

    const totalDocs = documents.size;
    const avgDocLength = totalDocs > 0 ? totalDocLength / totalDocs : 0;

    this.index = {
      documents,
      documentFrequency,
      avgDocLength,
      totalDocs,
    };
  }

  /**
   * Search using the BM25 algorithm.
   *
   * The graph does not reload per query.
   * The method scores candidates from the in-memory index.
   * The method resolves matching candidate entities through the public lookup
   * before bounded selection, so stale hits cannot consume a result slot.
   * The method builds matched fields for each returned hit only.
   * Outside production, each returned entity is a frozen copy, as `loadGraph()` provides.
   * A caller cannot mutate the storage cache through a result.
   *
   * A `limit` below 1 returns no results.
   *
   * @param query - Search query
   * @param limit - Maximum results to return
   * @returns Array of search results sorted by BM25 score
   */
  async search(query: string, limit: number = SEARCH_LIMITS.DEFAULT): Promise<SearchResult[]> {
    const effectiveLimit = Math.min(limit, SEARCH_LIMITS.MAX);

    // Ensure index is built
    if (!this.index) {
      await this.buildIndex();
    }

    if (!this.index || this.index.documents.size === 0) {
      return [];
    }

    // Tokenize query
    const queryTerms = this.tokenize(query);
    if (queryTerms.length === 0) {
      return [];
    }
    await this.storage.ensureLoaded();
    const corpusSize = this.storage.cachedGraph?.entities.length ?? this.index.totalDocs;
    // Storage-native FTS supplies the candidate names; the in-memory BM25 index still scores them.
    // Only the set of names is used, so the storage is asked for it unranked.
    // The lookup runs with this search as `this` and reads its `storage` field.
    const candidateNames = await getFtsCandidateNames.call(
      this as unknown as FtsOwner,
      query,
      corpusSize,
      false,
    );
    if (candidateNames?.size === 0) return [];

    const { k1, b } = this.config;
    const { documents, documentFrequency, avgDocLength, totalDocs } = this.index;
    const cap = Number.isFinite(effectiveLimit) ? Math.max(0, Math.floor(effectiveLimit)) : 0;
    if (cap === 0) return [];
    const scored = new BoundedTopK<{ entityName: string; docEntry: BM25DocumentEntry; score: number; entity?: Entity; order: number }>(
      cap, (x, y) => y.score - x.score || x.order - y.order,
    );

    // Precompute per-position IDF array and unique term posting count once per query.
    const idfByTerm = new Map<string, number>();
    const queryIdfs = new Float64Array(queryTerms.length);
    let postingSize = 0;
    for (let i = 0; i < queryTerms.length; i++) {
      const term = queryTerms[i];
      let idf = idfByTerm.get(term);
      if (idf === undefined) {
        const df = documentFrequency.get(term) || 0;
        idf = df > 0 ? Math.log((totalDocs - df + 0.5) / (df + 0.5) + 1) : 0;
        idfByTerm.set(term, idf);
        postingSize += this.postings.get(term)?.length ?? 0;
      }
      queryIdfs[i] = idf;
    }

    const k1Plus1 = k1 + 1;
    const oneMinusB = 1 - b;
    const bOverAvg = avgDocLength > 0 ? b / avgDocLength : 0;
    const qLen = queryTerms.length;

    // Reused probe avoids allocating candidate wrapper objects for rejected documents.
    const probe = { entityName: '', docEntry: undefined as unknown as BM25DocumentEntry, score: 0, order: 0 };

    const scoreDoc = (entityName: string, docEntry: BM25DocumentEntry, order: number): void => {
      // Length normalisation is per document, shared by all query terms.
      const denominatorBase = k1 * (oneMinusB + bOverAvg * docEntry.docLength);
      const termFreqs = docEntry.termFreqs;

      let score = 0;
      for (let i = 0; i < qLen; i++) {
        const tf = termFreqs.get(queryTerms[i]);
        if (tf === undefined || tf === 0) continue;
        score += queryIdfs[i] * ((tf * k1Plus1) / (tf + denominatorBase));
      }

      if (score > 0) {
        // Resolve before selection so stale hits cannot consume a top-k slot.
        probe.score = score;
        probe.order = order;
        if (!scored.wouldAccept(probe)) return;
        const entity = this.storage.getEntityByName(entityName);
        if (entity) scored.add({ entityName, docEntry, score, order, entity });
      }
    };

    const dense = candidateNames === null && postingSize >= documents.size / 2;
    if (dense) {
      let denseOrder = 0;
      for (const [entityName, docEntry] of documents) {
        scoreDoc(entityName, docEntry, denseOrder++);
      }
    } else if (candidateNames !== null && candidateNames.size < postingSize) {
      for (const name of candidateNames) {
        const docEntry = documents.get(name);
        if (docEntry) scoreDoc(name, docEntry, this.documentOrder.get(name)!);
      }
    } else if (idfByTerm.size === 1 && candidateNames === null) {
      const posting = this.postings.get(queryTerms[0]);
      if (posting) {
        for (let i = 0; i < posting.length; i++) {
          const name = posting[i];
          const docEntry = documents.get(name);
          if (docEntry) scoreDoc(name, docEntry, this.documentOrder.get(name)!);
        }
      }
    } else {
      const union = new Set<string>();
      for (const term of idfByTerm.keys()) {
        const posting = this.postings.get(term);
        if (!posting) continue;
        for (let i = 0; i < posting.length; i++) {
          const name = posting[i];
          if (candidateNames === null || candidateNames.has(name)) {
            if (union.has(name)) continue;
            union.add(name);
            const docEntry = documents.get(name);
            if (docEntry) scoreDoc(name, docEntry, this.documentOrder.get(name)!);
          }
        }
      }
    }

    const winners = scored.sorted();
    const results = new Array<SearchResult>(winners.length);
    for (let i = 0; i < winners.length; i++) {
      const { docEntry, score, entity: live } = winners[i];
      const entity = borrowGraphView(live!);
      results[i] = { entity, score, matchedFields: this.matchedFieldsOf(entity, queryTerms, docEntry) };
    }
    return results;
  }

  /**
   * Return the fields of an entity that contain the query terms that the document matched.
   * For observations, the last matching term decides the list.
   */
  private matchedFieldsOf(
    entity: Entity,
    queryTerms: string[],
    docEntry: BM25DocumentEntry,
  ): SearchResult['matchedFields'] {
    const cached = this.storage.getLowercased?.(entity.name);
    const lowercased =
      cached && cached.observations.length === entity.observations.length ? cached : undefined;
    const nameLower = lowercased ? lowercased.name : entity.name.toLowerCase();
    const typeLower = lowercased ? lowercased.entityType : entity.entityType.toLowerCase();

    const matchedFields: SearchResult['matchedFields'] = {};
    for (let i = 0; i < queryTerms.length; i++) {
      const term = queryTerms[i];
      if ((docEntry.termFreqs.get(term) || 0) === 0) continue;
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
   * Update the index for changed entities.
   *
   * @param changedEntityNames - Names of entities that changed
   */
  async update(changedEntityNames: Set<string>): Promise<void> {
    if (!this.index) {
      await this.buildIndex();
      return;
    }

    if (
      typeof this.storage.ensureLoaded === 'function' &&
      typeof this.storage.getEntityByName === 'function'
    ) {
      await this.storage.ensureLoaded();
      for (const entityName of changedEntityNames) {
        this.removeDocument(entityName);
        const entity = this.storage.getEntityByName(entityName);
        if (entity) this.addDocument(entity);
      }
      return;
    }

    const graph = await this.storage.loadGraph();
    const entityMap = new Map(graph.entities.map(e => [e.name, e]));

    for (const entityName of changedEntityNames) {
      this.removeDocument(entityName);
      const entity = entityMap.get(entityName);
      if (entity) this.addDocument(entity);
    }
  }

  /**
   * Incrementally add an entity to the index, mirroring
   * `TFIDFIndexManager.addDocument`. Maintains the running average
   * document length and per-term document-frequency counts so a full
   * `buildIndex()` is not needed after each entity create.
   *
   * Idempotent: if `entity.name` is already in the index, it is replaced
   * (equivalent to a remove + add).
   *
   * @param entity - Entity to index. Only the fields read by
   *   `indexEntity` (name, entityType, observations) are used.
   */
  addDocument(entity: { name: string; entityType: string; observations: string[]; tags?: string[] }): void {
    // Mirror TFIDFIndexManager: addDocument is a no-op until buildIndex() runs.
    if (!this.index) {
      return;
    }

    // If already present, remove first so DF counts and length stats stay
    // consistent across replaces.
    if (this.index.documents.has(entity.name)) {
      this.removeDocument(entity.name);
    }

    const entry = this.indexEntity(entity, this.index.documentFrequency);
    this.index.documents.set(entity.name, entry);

    // Maintain running average document length.
    const oldTotalLength = this.index.avgDocLength * this.index.totalDocs;
    this.index.totalDocs = this.index.documents.size;
    this.index.avgDocLength = this.index.totalDocs > 0
      ? (oldTotalLength + entry.docLength) / this.index.totalDocs
      : 0;
  }

  /**
   * Update an entity in the index. Equivalent to `removeDocument` followed
   * by `addDocument`; provided for API symmetry with `TFIDFIndexManager`.
   * No-op when the entity is not yet in the index — call `addDocument`
   * directly if you need to insert a new entity.
   */
  updateDocument(entity: { name: string; entityType: string; observations: string[]; tags?: string[] }): void {
    if (!this.index || !this.index.documents.has(entity.name)) {
      return;
    }
    this.addDocument(entity);
  }

  /**
   * Incrementally remove an entity from the index, mirroring
   * `TFIDFIndexManager.removeDocument`.
   *
   * @param entityName - Name of entity to remove
   * @returns `true` if the entity was in the index and removed
   */
  removeDocument(entityName: string): boolean {
    if (!this.index) {
      return false;
    }

    const entry = this.index.documents.get(entityName);
    if (!entry) {
      return false;
    }

    // Update document frequency counts and postings in one pass over entry terms
    for (const term of entry.termFreqs.keys()) {
      const df = this.index.documentFrequency.get(term) || 0;
      if (df <= 1) {
        this.index.documentFrequency.delete(term);
      } else {
        this.index.documentFrequency.set(term, df - 1);
      }
      const posting = this.postings.get(term);
      if (posting) {
        const idx = posting.indexOf(entityName);
        if (idx !== -1) {
          const last = posting.length - 1;
          if (idx !== last) posting[idx] = posting[last];
          posting.pop();
        }
        if (posting.length === 0) this.postings.delete(term);
      }
    }

    this.index.documents.delete(entityName);
    this.documentOrder.delete(entityName);

    // O(1) running-average update: subtract the removed doc's length from
    // the previous total and divide by the new doc count.
    const previousTotalLength = this.index.avgDocLength * this.index.totalDocs;
    this.index.totalDocs = this.index.documents.size;
    this.index.avgDocLength = this.index.totalDocs > 0
      ? (previousTotalLength - entry.docLength) / this.index.totalDocs
      : 0;

    return true;
  }

  /**
   * Clear the index.
   */
  clearIndex(): void {
    this.index = null;
    this.postings.clear();
    this.documentOrder.clear();
    this.nextOrder = 0;
  }

  /**
   * Check if the index is built.
   */
  isIndexed(): boolean {
    return this.index !== null;
  }

  /**
   * Get index statistics.
   */
  getIndexStats(): { documents: number; terms: number; avgDocLength: number } | null {
    if (!this.index) {
      return null;
    }
    return {
      documents: this.index.documents.size,
      terms: this.index.documentFrequency.size,
      avgDocLength: this.index.avgDocLength,
    };
  }
}
