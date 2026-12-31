[MemoryJS Reference](../../index.md) / search

# search

<!-- BEGIN GENERATED (api-docs-gen) -->

162 public exports in category **search**.

| Export | Kind | Description |
| --- | --- | --- |
| [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) | interface | Adaptive depth calculation parameters. |
| [`AdequacyCheck`](AdequacyCheck.md) | interface | The adequacy verdict for a set of results. |
| [`BasicSearch`](BasicSearch.md) | class | Performs basic text search with optional filters and caching. |
| [`BloomFilter`](BloomFilter.md) | class | A bit-array-backed Bloom filter. Backed by `Uint8Array` so each bit costs 1/8 byte. Supports `add` / `mayContain` / `clear` / `size`. |
| [`BloomPreScreener`](BloomPreScreener.md) | class | Pre-screener that maintains a per-entity term filter plus per-type and per-tag global filters. The intent is to make `mayContainQuery` cheap |
| [`BloomPreScreenerOptions`](BloomPreScreenerOptions.md) | interface | Pre-screen options. |
| [`BM25Config`](BM25Config.md) | interface | BM25 configuration parameters. |
| [`BM25DocumentEntry`](BM25DocumentEntry.md) | interface | BM25 index entry for a single document. |
| [`BM25Index`](BM25Index.md) | interface | BM25 index structure. |
| [`BM25Search`](BM25Search.md) | class | BM25 Search implementation. |
| [`BooleanSearch`](BooleanSearch.md) | class | Performs boolean search with query parsing and AST evaluation. |
| [`BrotliColdTier`](BrotliColdTier.md) | class | Brotli-compressed cold tier. The whole shard is a single brotli-compressed JSONL stream. Mutations recompress + rewrite the entire file; rea |
| [`BrotliColdTierOptions`](BrotliColdTierOptions.md) | interface | Configuration for `BrotliColdTier`. |
| [`buildTieredIndex`](buildTieredIndex.md) | function | Build a `TieredIndex` with the eviction chain wired: hot evicts to warm, warm evicts to cold. |
| [`CachedQueryEntry`](CachedQueryEntry.md) | interface | A cached analysis, with its optional plan and access metadata. |
| [`createEmbeddingService`](createEmbeddingService.md) | function | Create an embedding service based on configuration. |
| [`createVectorStore`](createVectorStore.md) | function | Create a vector store based on storage type. |
| [`DEFAULT_BM25_CONFIG`](DEFAULT_BM25_CONFIG.md) | const | Default BM25 parameters based on research recommendations. |
| [`DEFAULT_EMBEDDING_CACHE_OPTIONS`](DEFAULT_EMBEDDING_CACHE_OPTIONS.md) | const | Default cache options. |
| [`DEFAULT_EVIDENCE_MAX_DEPTH`](DEFAULT_EVIDENCE_MAX_DEPTH.md) | const | Default maximum path length in hops. |
| [`DEFAULT_EVIDENCE_MAX_PATHS_PER_RESULT`](DEFAULT_EVIDENCE_MAX_PATHS_PER_RESULT.md) | const | Default maximum number of evidence paths per result. |
| [`DEFAULT_HYBRID_WEIGHTS`](DEFAULT_HYBRID_WEIGHTS.md) | const | *Unverified: no doc comment* |
| [`DEFAULT_INDEXER_OPTIONS`](DEFAULT_INDEXER_OPTIONS.md) | const | Default indexer options. |
| [`DEFAULT_MAX_PAGERANK_ENTITIES`](DEFAULT_MAX_PAGERANK_ENTITIES.md) | const | Default entity-count threshold for skipping PageRank. |
| [`DEFAULT_NEIGHBOR_DAMPING`](DEFAULT_NEIGHBOR_DAMPING.md) | const | Default damping applied to a neighbor's inherited combined score. |
| [`DEFAULT_NEIGHBOR_TOP_K`](DEFAULT_NEIGHBOR_TOP_K.md) | const | Default number of top results whose neighbors are expanded. |
| [`DEFAULT_SCORER_WEIGHTS`](DEFAULT_SCORER_WEIGHTS.md) | const | *Unverified: no doc comment* |
| [`DiskWarmTier`](DiskWarmTier.md) | class | Durable JSONL-backed warm tier. |
| [`DiskWarmTierOptions`](DiskWarmTierOptions.md) | interface | Options for `DiskWarmTier`: sidecar file path, name, entry bound and eviction callback. |
| [`DOCUMENT_PREFIX`](DOCUMENT_PREFIX.md) | const | *Unverified: no doc comment* |
| [`EarlyTerminationManager`](EarlyTerminationManager.md) | class | Runs search layers cheapest first and stops as soon as the results are adequate. |
| [`EarlyTerminationOptions`](EarlyTerminationOptions.md) | interface | Options of early termination; an unset field takes its default. |
| [`EarlyTerminationResult`](EarlyTerminationResult.md) | interface | The outcome of a search with early termination. |
| [`EmbeddingCache`](EmbeddingCache.md) | class | LRU cache for embedding vectors with hit/miss tracking. |
| [`EmbeddingCacheOptions`](EmbeddingCacheOptions.md) | interface | Options for EmbeddingCache. |
| [`EmbeddingCacheStats`](EmbeddingCacheStats.md) | interface | Statistics for the embedding cache. |
| [`EmbeddingProgressCallback`](EmbeddingProgressCallback.md) | type | Phase 12 Sprint 5: Callback for batch embedding progress. |
| [`entityToText`](entityToText.md) | function | Convert an entity to a text representation for embedding. |
| [`EvidenceAnchor`](EvidenceAnchor.md) | interface | An anchor entity: a direct query match to trace evidence paths from. |
| [`EvidencePathBuilder`](EvidencePathBuilder.md) | class | Builds traceable evidence paths from query-anchor entities to result entities over a graph snapshot. |
| [`EvidencePathSet`](EvidencePathSet.md) | interface | Evidence paths for a single result plus a truncation marker. |
| [`ExecutorGraphSource`](ExecutorGraphSource.md) | interface | A source of the graph snapshot that evidence paths are traced over. |
| [`ExplainedEntityResult`](ExplainedEntityResult.md) | interface | An entity result with the evidence paths that lead to it. |
| [`ExplainedHybridSearchResult`](ExplainedHybridSearchResult.md) | interface | HybridSearchResult variant carrying the R2/R7 optional annotations. All fields are optional, so every ExplainedHybridSearchResult is a valid |
| [`ExplainHybridOptions`](ExplainHybridOptions.md) | interface | R2/R7 additive options for hybrid search. All default off — when absent, search behavior and result shapes are byte-identical to before thes |
| [`ExplainPlanResult`](ExplainPlanResult.md) | interface | The result of `SearchManager.explainPlan`: a printable tree and the plan it renders. |
| [`ExtendedQueryCostEstimate`](ExtendedQueryCostEstimate.md) | interface | Extended cost estimate with layer recommendations. |
| [`FilterObservation`](FilterObservation.md) | interface | A single filter observation. |
| [`FlushResult`](FlushResult.md) | interface | Result of a flush operation. |
| [`formatQueryPlanAscii`](formatQueryPlanAscii.md) | function | Renders a QueryPlan as a multi-line ASCII tree without a trailing newline. |
| [`FuzzySearch`](FuzzySearch.md) | class | Performs fuzzy search with configurable similarity threshold. |
| [`FuzzySearchOptions`](FuzzySearchOptions.md) | interface | Options for FuzzySearch constructor. |
| [`GraphHybridOptions`](GraphHybridOptions.md) | interface | Additive graph-channel options for hybrid search. All default off. |
| [`GraphHybridSearchResult`](GraphHybridSearchResult.md) | interface | HybridSearchResult variant whose scores may carry the normalized graph-connectivity score. Now that the canonical `matchedLayers` union incl |
| [`GraphLayerResult`](GraphLayerResult.md) | type | Result from the graph-connectivity layer (e.g. normalized PageRank from GraphRankPrior). Same shape as the symbolic layer results. |
| [`GraphRankPrior`](GraphRankPrior.md) | class | Provides cached graph-connectivity ranking signals (PageRank + degree). |
| [`GraphRankPriorOptions`](GraphRankPriorOptions.md) | interface | Options for {@link GraphRankPrior}. |
| [`HybridScorer`](HybridScorer.md) | class | Combines multiple search signals using min-max normalization and configurable weights. |
| [`HybridScorerOptions`](HybridScorerOptions.md) | interface | Options for `HybridScorer`: layer weights, minimum combined score, and weight normalization. |
| [`HybridSearchLayer`](HybridSearchLayer.md) | type | Matched-layer union including the graph-connectivity channel. |
| [`HybridSearchManager`](HybridSearchManager.md) | class | Combines semantic, lexical, symbolic, and (optionally) graph-connectivity search layers with configurable weights. |
| [`HybridWeights`](HybridWeights.md) | interface | Weight of each layer in the combined score. |
| [`IIndexTier`](IIndexTier.md) | interface | Single tier of storage. Hot, warm, and cold tiers all implement this — the composer wires them together. Implementations don't know they're  |
| [`IncrementalIndexer`](IncrementalIndexer.md) | class | Incremental indexer for embedding vectors. |
| [`IncrementalIndexerOptions`](IncrementalIndexerOptions.md) | interface | Options for IncrementalIndexer. |
| [`IndexMemoryUsage`](IndexMemoryUsage.md) | interface | Statistics about memory usage. |
| [`IndexOperation`](IndexOperation.md) | interface | Queued index operation. |
| [`IndexOperationType`](IndexOperationType.md) | type | Types of index operations. |
| [`IndexRecommendation`](IndexRecommendation.md) | interface | A recommendation worth materialising as a partial index. |
| [`InMemoryVectorStore`](InMemoryVectorStore.md) | class | In-Memory Vector Store |
| [`isPrefixPattern`](isPrefixPattern.md) | function | Returns true when the pattern is a plain prefix such as `foo*`. |
| [`ITieredIndex`](ITieredIndex.md) | interface | Composer interface — what callers see. Implementations decide how many tiers they wrap and the promotion/demotion policy. |
| [`l2Normalize`](l2Normalize.md) | function | Phase 12 Sprint 5: L2 normalize a vector for cosine similarity. |
| [`LayerRecommendationOptions`](LayerRecommendationOptions.md) | interface | Layer recommendation options. |
| [`LayerTiming`](LayerTiming.md) | interface | Timing and outcome of one search layer. |
| [`LexicalSearchResult`](LexicalSearchResult.md) | interface | One result from the lexical layer, with its raw lexical score. |
| [`LlamaCppEmbeddingOptions`](LlamaCppEmbeddingOptions.md) | interface | llama.cpp Embedding Service |
| [`LlamaCppEmbeddingService`](LlamaCppEmbeddingService.md) | class | Embedding service that calls a llama.cpp server over HTTP. |
| [`LLMExecuteOptions`](LLMExecuteOptions.md) | interface | Per-call options; with `explain`, each result carries its evidence paths. |
| [`LLMProvider`](LLMProvider.md) | interface | Provider of LLM text completion; implement it to use any LLM backend. |
| [`LLMQueryPlanner`](LLMQueryPlanner.md) | class | Decomposes natural language queries into StructuredQuery objects; an LLM failure falls back to keywords. |
| [`LLMQueryPlannerConfig`](LLMQueryPlannerConfig.md) | interface | Configuration of the LLM query planner. |
| [`LLMSearchExecutor`](LLMSearchExecutor.md) | class | Runs a StructuredQuery: date range, ranked keyword search with a basic-search fallback, then post-filters. |
| [`LLMSearchExecutorOptions`](LLMSearchExecutorOptions.md) | interface | Options of the executor. |
| [`LocalEmbeddingService`](LocalEmbeddingService.md) | class | Local Embedding Service |
| [`LRUHotTier`](LRUHotTier.md) | class | In-memory index tier with least-recently-used eviction. |
| [`LRUHotTierOptions`](LRUHotTierOptions.md) | interface | Options for `LRUHotTier`: entry and byte bounds, size estimator, name and eviction callback. |
| [`LSHVectorStore`](LSHVectorStore.md) | class | Approximate retrieval with exact cosine reranking of candidates. Small corpora and queries with fewer than k candidates use an exact fallbac |
| [`LSHVectorStoreOptions`](LSHVectorStoreOptions.md) | interface | Tuning controls for opt-in approximate angular nearest-neighbor retrieval. |
| [`matchesPhrase`](matchesPhrase.md) | function | Returns true when the lowercased text holds the terms as consecutive words. |
| [`matchesPrefix`](matchesPrefix.md) | function | Returns true when the text starts with the pattern minus its last character, ignoring case. |
| [`MaterializedViewsManager`](MaterializedViewsManager.md) | class | Manages a small number of named materialised views over the graph. |
| [`MockEmbeddingService`](MockEmbeddingService.md) | class | Mock Embedding Service for testing |
| [`NeighborExpansionOptions`](NeighborExpansionOptions.md) | interface | One-hop neighbor expansion options (only a single hop is supported). |
| [`NGramIndex`](NGramIndex.md) | class | In-memory n-gram index for approximate string matching. |
| [`NGramIndexStats`](NGramIndexStats.md) | interface | Statistics for the NGramIndex. |
| [`OpenAIEmbeddingService`](OpenAIEmbeddingService.md) | class | OpenAI Embedding Service |
| [`OptimizedInvertedIndex`](OptimizedInvertedIndex.md) | class | Optimized Inverted Index using integer document IDs. |
| [`ParallelSearchExecutor`](ParallelSearchExecutor.md) | class | Executes search layers concurrently; a failing layer never fails the others. |
| [`ParallelSearchOptions`](ParallelSearchOptions.md) | interface | Options of a parallel search; `signal` stops the wait on a layer, not the layer's own work. |
| [`ParallelSearchResult`](ParallelSearchResult.md) | interface | The results of all layers with their timings. |
| [`ParsedTemporalRange`](ParsedTemporalRange.md) | interface | A resolved temporal range with concrete Date boundaries. |
| [`PartialIndexAdvisor`](PartialIndexAdvisor.md) | class | Per-pattern frequency tracker plus partial-index materialiser. |
| [`PartialIndexAdvisorOptions`](PartialIndexAdvisorOptions.md) | interface | Options for the advisor. |
| [`PostingListResult`](PostingListResult.md) | interface | Result from a posting list lookup. |
| [`ProximityMatch`](ProximityMatch.md) | interface | Result of a proximity match. |
| [`ProximityMatchLocation`](ProximityMatchLocation.md) | interface | Location where proximity match was found. |
| [`ProximitySearch`](ProximitySearch.md) | class | Proximity search implementation. |
| [`QuantizationParams`](QuantizationParams.md) | interface | Quantization parameters for a vector set. |
| [`QuantizedSearchResult`](QuantizedSearchResult.md) | interface | Search result from quantized vector store. |
| [`QuantizedVectorStore`](QuantizedVectorStore.md) | class | Quantized Vector Store with 8-bit scalar quantization. |
| [`QuantizedVectorStoreOptions`](QuantizedVectorStoreOptions.md) | interface | Configuration options for QuantizedVectorStore. |
| [`QuantizedVectorStoreStats`](QuantizedVectorStoreStats.md) | interface | Statistics for the quantized vector store. |
| [`QUERY_PREFIX`](QUERY_PREFIX.md) | const | Phase 12 Sprint 5: Prefixes for query-optimized embedding encoding. |
| [`QueryAnalyzer`](QueryAnalyzer.md) | class | Extracts structured information from natural language queries with rule-based heuristics. |
| [`QueryCostEstimator`](QueryCostEstimator.md) | class | Estimates search query costs and recommends optimal methods. |
| [`QueryLogger`](QueryLogger.md) | class | Query logger that drops events below its level and never lets an output failure reach the search. |
| [`QueryLoggerConfig`](QueryLoggerConfig.md) | interface | Configuration of a QueryLogger; unset fields read the MEMORY_QUERY_LOG* environment variables. |
| [`QueryParser`](QueryParser.md) | class | Parses search query strings into QueryNode trees. |
| [`QueryPlanCache`](QueryPlanCache.md) | class | Query plan cache; it also satisfies the pressure-aware cache shape of CachePressureCoordinator. |
| [`QueryPlanCacheOptions`](QueryPlanCacheOptions.md) | interface | Options of the query plan cache. |
| [`QueryPlanCacheStats`](QueryPlanCacheStats.md) | interface | Cache statistics for monitoring. |
| [`QueryPlanner`](QueryPlanner.md) | class | Generates execution plans from query analysis by selecting layers and strategies. |
| [`RankedSearch`](RankedSearch.md) | class | Performs TF-IDF ranked search with optional pre-calculated indexes. |
| [`RefinementHistoryEntry`](RefinementHistoryEntry.md) | interface | One iteration of the refinement history. |
| [`ReflectionManager`](ReflectionManager.md) | class | Retrieves results iteratively, refining the query and raising the limit until the results are adequate. |
| [`ReflectionOptions`](ReflectionOptions.md) | interface | Options of reflection-based retrieval; an unset field takes its default. |
| [`ReflectionResult`](ReflectionResult.md) | interface | The outcome of reflection-based retrieval. |
| [`SavedSearchManager`](SavedSearchManager.md) | class | Manages saved search queries with usage tracking. |
| [`ScoredResult`](ScoredResult.md) | interface | One combined result: normalized per-layer scores, raw scores and the weighted total. |
| [`SearchFilterChain`](SearchFilterChain.md) | class | Centralized filter chain for all search implementations. Ensures consistent filtering behavior across search types. |
| [`SearchFilters`](SearchFilters.md) | interface | Search filter configuration options. All filters are optional - entities pass if filter is not specified. |
| [`SearchLayer`](SearchLayer.md) | type | Layer type for hybrid search. |
| [`SearchManager`](SearchManager.md) | class | Provides the search operations over a knowledge graph, including node search. |
| [`SearchSuggestions`](SearchSuggestions.md) | class | Generates "did you mean?" suggestions and auto-corrects queries against a vocabulary built from the graph. |
| [`SemanticLayerResult`](SemanticLayerResult.md) | interface | One result from the semantic layer, with its cosine similarity. |
| [`SemanticSearch`](SemanticSearch.md) | class | Semantic Search Manager |
| [`SemanticSearchOptions`](SemanticSearchOptions.md) | interface | Optional collaborators for `SemanticSearch`, such as the embedding cache. |
| [`SpellChecker`](SpellChecker.md) | class | Suggests vocabulary terms that are close to a possibly misspelled query. |
| [`SpellCheckerConfig`](SpellCheckerConfig.md) | interface | Configuration for `SpellChecker`. |
| [`SpellSuggestion`](SpellSuggestion.md) | interface | A single ranked correction. |
| [`SQLiteStorageWithEmbeddings`](SQLiteStorageWithEmbeddings.md) | interface | Interface for SQLite storage with embedding support. |
| [`SQLiteVectorStore`](SQLiteVectorStore.md) | class | SQLite Vector Store |
| [`STOPWORDS`](STOPWORDS.md) | const | Common English stopwords to filter from queries and documents. These words are too common to provide meaningful ranking signal. |
| [`StructuredQuery`](StructuredQuery.md) | interface | A structured query; `keywords` holds at least one term unless the input was empty. |
| [`SuggestOptions`](SuggestOptions.md) | interface | Options for `suggest()`. |
| [`SymbolicResult`](SymbolicResult.md) | interface | Result from symbolic search with match score. |
| [`SymbolicSearch`](SymbolicSearch.md) | class | Filters entities using structured metadata predicates (tags, types, dates, importance, hierarchy). |
| [`SymbolicSearchResult`](SymbolicSearchResult.md) | interface | One result from the symbolic (metadata filter) layer, with its raw score. |
| [`TemporalFilterField`](TemporalFilterField.md) | type | Which timestamp field(s) to filter against. |
| [`TemporalQueryParser`](TemporalQueryParser.md) | class | Parses natural language temporal expressions into concrete date ranges. |
| [`TemporalSearch`](TemporalSearch.md) | class | Searches entities by time range. |
| [`TemporalSearchOptions`](TemporalSearchOptions.md) | interface | Options for temporal search. |
| [`TFIDFEventSync`](TFIDFEventSync.md) | class | Phase 10 Sprint 3: Synchronizes TF-IDF index with graph changes via events. |
| [`TFIDFIndexManager`](TFIDFIndexManager.md) | class | Manages TF-IDF index lifecycle: building, updating, and persistence. |
| [`TierAccessStats`](TierAccessStats.md) | interface | Per-tier access counters. Reset by `ITieredIndex.clear()` and monotonically increase otherwise. Used by `ctx.diagnostics()` to report tier h |
| [`TieredIndex`](TieredIndex.md) | class | Three-tier (hot, warm, optional cold) composer. Implementations of the tier interfaces are caller-provided so this module stays decoupled fr |
| [`TieredIndexBuildOptions`](TieredIndexBuildOptions.md) | interface | Build a 3-tier composer with eviction callbacks wired correctly. Pass the tier *factories* rather than constructed instances, since the `onE |
| [`TieredIndexOptions`](TieredIndexOptions.md) | interface | The tier instances that a `TieredIndex` composes: hot, warm and an optional cold tier. |
| [`TokenEstimationOptions`](TokenEstimationOptions.md) | interface | Token estimation options. |
| [`ViewDefinition`](ViewDefinition.md) | interface | A registered view's stable identifier and its filter predicate. |
| [`ViewSnapshot`](ViewSnapshot.md) | interface | Snapshot returned by `query()`. |

<!-- END GENERATED -->
