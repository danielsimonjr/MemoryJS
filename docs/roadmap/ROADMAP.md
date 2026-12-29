# MemoryJS Roadmap

**Last refreshed**: 2026-12-28 (v6.2.0 docs sweep; archived completed plans live under [`docs/archive/`](../archive/README.md)).

Forward-looking work tracker. **Shipped features are not listed here** — see [CHANGELOG.md](../../CHANGELOG.md) for the per-version history and [`docs/planning/FUTURE_FEATURES_IMPLEMENTATION_PLAN.md`](../planning/FUTURE_FEATURES_IMPLEMENTATION_PLAN.md) for the per-phase task ledger of completed work.

> **Where the codebase is now** (2026-12-09 snapshot; current version 6.2.0)
>
> - 427 `src/` TypeScript files / ~140k LOC / 13,337 passing tests (596 test files; `SKIP_BENCHMARKS=true`) / 11 modules
> - Phases 1–3, 3B (3B.1–3B.8), 3C, 3D, η-series, δ, β, Phase 2 memory-types sprints 4–8, and Phase 3 memory-types expansion all shipped (see [CHANGELOG.md](../../CHANGELOG.md))
> - Phases 0–11 of the performance & scale track shipped via PR #34 in the v1.15.0 line: mmap-backed I/O, segment-sharded JSONL, columnar observation storage, tiered indexing, in-memory compression adapters, minimal SPARQL subset, write-ahead log, extracted `BackupManager`, CRDT primitives, ABAC + RLS + API keys, HITS / clique / Louvain graph algorithms, structured logger, bounded `TaskQueue`, BM25 incrementality, SQLite read pool
>
> The list below is the genuinely outstanding work as of 2026-12-09.

---

## Open Work

> **Learning loop (Recursa):** shipped in #274–#282 (skills, instruction sets, harness, evaluation, leaf and recursive learner, bootstrapping, `RecursaToolAdapter`). See `docs/development/RECURSA_SPEC_2026-11-06.md` §4.1 for the PR map. Not an open item.

### Priority 1 — next sprint

#### 1. ~~Failure Memory hardening (Phase 2 Sprint 4)~~ — ✅ shipped
- Closed via `FailureManager` (`src/agent/FailureManager.ts`) + `MemoryType: 'failure'` extension + `ctx.failureManager` lazy getter
- Pre-task `lookupForTask()` substring MVP; `SearchManager.semanticSearch` integration deferred to a follow-up

#### 2. ~~Plan / Goal Stack (Phase 2 Sprint 5)~~ — ✅ shipped
- Closed via `PlanManager` (`src/agent/PlanManager.ts`) + `MemoryType: 'plan'` extension + `ctx.plan` lazy getter
- `PlanRecord` with `rootGoal: GoalNode` (recursive tree), `currentNodeId`, `PlanLifecycle` / `GoalNodeLifecycle` discriminated unions, `history: GoalEvent[]`, optional `acceptanceCriteria` per node
- Public API: `createPlan` / `pushSubGoal` / `transitionNode` / `markPlanComplete` / `abandonPlan` / `findPlan` / `findNode` / `getCurrentPath` / `getActivePlan` / `listPlans`
- `validatePlanInvariants` runs after every mutation (unique ids, `currentNodeId ∈ tree`, no cycles); cycle-protected DFS in `findNodeInTree` / `findPathToNode` as defense against corrupted on-disk plans
- Branded `PlanId` / `GoalNodeId` prevent id-type confusion; `MarkResolvedResult` discriminates `'resolved' | 'already-resolved' | 'not-found' | 'vanished-mid-update'`
- 36 unit tests passing; consolidation-pipeline stage + wakeUp L1.5 layer follow as separate sprints

#### 3. ~~Trust Hierarchy formalization (Phase 2 Sprint 6)~~ — ✅ shipped (partial)
- Closed (type + backfill + `ConflictResolver` strategy): `TrustLevel` union (`'ground-truth' | 'verified' | 'inferred' | 'unverified'`) added to `MemorySource.trustLevel?:`; `inferTrustLevel(source)` backfill from `method` + `reliability` with `DEFAULT_TRUST_THRESHOLDS` overridable defaults; `compareTrustLevel` standard comparator; new `'trust_level'` `ConflictStrategy` with recency tiebreak in `ConflictResolver.resolveTrustLevel`
- `CollaborativeSynthesis.resolveConflicts` ordering integration closed in v2.0.x — `ConflictResolutionPolicy` gains a `{ strategy: 'trust_level' }` variant that sorts candidates by categorical `TrustLevel` descending with recency tiebreak, mirroring `ConflictResolver.resolveTrustLevel`.
- Verified: 31/31 trust-level + `ConflictResolver` tests; 1957/1957 sibling agent + types + ManagerContext suites green

#### 4. ~~Heuristic Guidelines Manager (3B.8)~~ — ✅ shipped (v2.0.x)
- Closed via storage-backed `HeuristicManager` (`src/agent/HeuristicManager.ts`) + `MemoryType: 'heuristic'` + `HeuristicEntity` + `ctx.heuristicManager` lazy getter (3B.8a) and `HeuristicExtractionStage` in `ConsolidationPipeline` that crystallises resolved failures + qualifying reflections into heuristics with content-hash idempotency (3B.8b). Last 3B item — closes the entire "From Storage to Experience" memory evolution series
- Manager surface: `add` / `get` / `match` (Jaccard × confidence) / `reinforce` / `recordContradiction` / `detectConflicts` / `remove` / `clear` / `list` / `size`. Mutating writes use `EntityManager` OCC; `reinforce`/`recordContradiction` return discriminated `HeuristicUpdateResult` (`'updated' | 'not-found' | 'conflict' | 'vanished-mid-update'`). `@experimental` tag on the match algorithm stays — future evolution toward semantic-similarity matching is in scope
- Stage surface: scans resolved `FailureRecord`s and qualifying `ReflectionRecord`s with `experienceType` + `keyInsights[]`. Configurable `minConfidence` / `maxPerRun` / `failureConfidence` / `reflectionConfidenceCap`. `runOnResolution(failureId)` helper for explicit single-failure passes. Not auto-registered on the default pipeline — construct and `registerStage()` explicitly

#### 5. ~~Entity-level observation deduplication~~ — ✅ shipped (v2.0.x)
- Closed via storage-backed `ObservationDedupManager` (`src/agent/ObservationDedupManager.ts`) + `ctx.observationDedupManager` lazy getter (Phase A) and `ObservationDedupReportStage` diagnostic pipeline stage (Phase B). Report-only — finds cross-entity duplicate observations without mutating; consumers decide on merge/strip
- Manager surface: `findDuplicateObservations(filter?)` (exact-hash, cheap) and `findJaccardDuplicates(filter?)` (token Jaccard with union-find grouping, opt-in expensive path). Filter supports `entityType` / `projectId` / `sessionId` scoping plus `minOccurrences` (default 2) and `maxGroups` (default 100) circuit-breakers
- Stage surface: `ObservationDedupReportStage` emits one `[info]`-prefixed entry per duplicate group on `StageResult.errors`; `transformed` always 0. Not auto-registered. `includeJaccard: true` opts in to the Jaccard tier
- Follow-ups (deferred): auto-merge into shared semantic entity (needs relation-design decision), auto-strip from individuals (destructive — needs governance)

### Priority 2 — within 1–2 sprints

#### 6. ~~Tool Affordance Memory (Phase 2 Sprint 7 — new memory type)~~ — ✅ shipped (v2.0.x)
- Closed via four workflow turns per [`docs/archive/roadmap/TOOL_AFFORDANCE_PLAN.md`](../archive/roadmap/TOOL_AFFORDANCE_PLAN.md) (archived): Tool A `ToolAffordanceManager` + `'tool_affordance'` memory type, Tool B `ToolCallObserver` producer pipeline, Tool C `MCPToolObserverAdapter` protocol shim, Tool D CLI + docs close
- Scope expansion: MemoryJS now tracks tool-call outcomes via `ctx.toolCallObserver` in addition to entity-layer memories. Documented on the Phase 2 Q4 resolution
- Manager surface: `recordOutcome` / `rollingStats` / `suggestTool` / `get` / `list` / `remove`. Observer: `observeStart` / `observeComplete` / `observeError` / `observePartial` / `cancel`. MCP shim: `wrapToolCall(envelope, handler)`. CLI: `memory tool-affordance list|show|stats|suggest`

#### 7. ~~Reflection Log scheduled pass (Phase 2 Sprint 8)~~ — ✅ shipped
- Closed via `AgentReflectionManager` (`src/agent/AgentReflectionManager.ts`; renamed from `ReflectionManager` in v2.9.x, back-compat alias `ReflectionMemoryManager`) + `MemoryType: 'reflection'` extension + `ctx.reflectionManager` lazy getter + `ReflectionStage` appended to `ConsolidationPipeline`
- New `ReflectionRecord` schema with `scope: 'session' | 'project' | 'global'`, `evidence: string[]`, `generalization_confidence: number`, `keyInsights[]`, content-hash dedup on `sha256(scope + sorted(evidence))`
- **Additive** by design (no supersession of evidence entities); raw `PatternResult.confidence ≥ 0.4` gate; session-end scheduling via explicit `runOnSessionEnd(sessionId)` helper (no `SessionManager` coupling)
- 29 unit tests across `ReflectionManager` (19) + `ReflectionStage` (10); 1986/1986 sibling agent + types + ManagerContext tests green
- Sprint 8 follow-ups closed in v2.0.x: (a) `PatternResult.sourceEntities` narrowing — `detectPatterns` now accepts optional `entityNames` and `ReflectionStage` attributes evidence only to entities whose observations matched a qualifying pattern; (b) `ExperienceExtractor.synthesizeExperience` wiring — `ReflectionStageConfig.experienceExtractor` (optional) drives `ReflectionRecord.experienceType` via `Experience.type` classification.
- Aliased export `ReflectionMemoryManager` at the agent barrel to avoid collision with existing `src/search/ReflectionManager` (progressive query refinement)

#### 8. Concrete Vector-DB drivers (MEM-06)
- `IVectorDBAdapter` interface + `InMemoryVectorAdapter` + `InMemoryVectorStore` + `SQLiteVectorStore` + `QuantizedVectorStore` all shipped
- Concrete external drivers still pending: **pgvector**, **Pinecone**, **Weaviate**
- Effort: high (each driver is its own integration project + auth + rate-limiting story)

#### 9. ~~PostgreSQL backend (MEM-05)~~ — ✅ shipped
- ~~Multi-user / multi-tenant deployment with row-level tenant isolation~~ (done: `PostgreSQLStorage` shipped v2.6.0, `src/core/PostgreSQLStorage.ts` with tsvector FTS; connection strings in `ManagerContext` v6.2.0, #390; real-database tests under `bun run test:postgres` and the CI `postgres (18)` job)
- Concrete vector-DB drivers (MEM-06) remain the open backend item — see item 8.

#### 10. ~~Spell correction layer~~ — ✅ shipped (v2.0.x)
- Closed via `src/search/SpellChecker.ts` — two-stage bigram-Jaccard pre-filter + Levenshtein re-rank, vocabulary auto-built from entity names + tag values, exposed via `ctx.spellChecker`
- Optional `QueryAnalyzer` integration ("did you mean…?" at parse time) deferred as a separate follow-up — the standalone manager API is the v1 surface

#### 11. Query Language DSL frontend
- `QueryParser` + `QueryDslError` + `QueryAnalyzer` shipped
- Full DSL frontend (SQL-like syntax, visual query builder) still pending
- Effort: high

#### 12. REST API generation polish — ⚠️ partial (v2.0.x)
- Shipped in v2.0.x: `RateLimiter` (`src/adapters/RateLimiter.ts`, in-memory token bucket) + pagination helpers (`paginate` / `parsePaginationParams` in `src/adapters/pagination.ts`, wired into `RestRouter.withDefaults` `/entities` and `/search`)
- **Still pending** (each warrants a go/no-go): Fastify plugin wrapper (adds dep — flagged by minimal-deps policy); OpenAPI generation (substantial — would parse `RouteDefinition` into OpenAPI 3.0 spec)
- Effort remaining: medium per deferred piece

### Priority 3 — within the next quarter

#### ~~Phase 3 memory-types expansion (Decision Rationale + Project Context + `do_not_remember`)~~ — ✅ shipped (v2.0.x)
- All three types from the Phase 2 backlog's P3/P4 section shipped via 9 workflow turns (3 per type) per [`docs/archive/roadmap/MEMORY_TYPES_EXPANSION_PHASE_3.md`](../archive/roadmap/MEMORY_TYPES_EXPANSION_PHASE_3.md) (archived)
- `do_not_remember`: storage-backed `ExclusionManager` (substring-mode v1; regex deferred) + write-block in `MemoryEngine.addTurn` (returns `{blocked, blockedByRuleId}`) + throw in `WorkingMemoryManager.createWorkingMemory` (`MemoryWriteBlockedError`). CLI: `memory exclude`
- Decision Rationale: storage-backed `DecisionManager` with discriminated lifecycle (proposed → accepted | rejected; accepted → superseded) + ADR markdown dual-write (`exportAsAdrMarkdown` / static `parseAdrMarkdown`). CLI: `memory decision`
- Project Context: storage-backed `ProjectContextManager` (one record per `projectId`; facts/conventions/commands/glossary) + `ContextWindowManager.wakeUp` integration (`WakeUpResult.projectContext` field). CLI: `memory project-context`

#### 13. Framework integrations
- `LangChainMemoryAdapter` scaffolded in `src/adapters/`
- LlamaIndex, Haystack, Semantic Kernel adapters not started
- Effort: medium per framework

#### 14. Concrete external DB drivers
- PostgreSQL adapter with pg_trgm for text search (overlaps with MEM-05)
- MongoDB integration for document-oriented storage
- Effort: high

#### 15. Encryption & GDPR tooling
- PII redactor + audit log shipped
- Formal GDPR-export workflow + right-to-erasure confirmation + tenant data isolation reports pending
- Effort: medium

#### 16. Public API tiering completion
- API-stability tags added; coverage incomplete
- Need explicit `@stable` / `@beta` / `@internal` on every public export
- Effort: low (mechanical, but requires sweep)

### Priority 4 — strategic / gated

#### 17. Elasticsearch integration
- Optional add-on; SQLite FTS5 + BM25 covers the common case
- Offload advanced full-text search; sync entities to ES index; hybrid local + ES queries
- Effort: high. **Gated**: user pull required to justify the dep

#### 18. Multi-node distributed architecture
- In-process building blocks ready: `WriteAheadLog`, `EntityProxy`, `CRDTGraph`, `FileSegmentStorage`, `FnvSegmentRouter`
- Missing: cross-host coordinator, read replicas, replication transport
- Effort: very high. **Gated**: design doc + clustering model decision required

#### 19. Cloud-native deployment artefacts
- Kubernetes manifests / Helm chart / Docker image / serverless adapters / cloud-storage backends (S3 / GCS / Azure Blob)
- Likely lives in a sibling repo (e.g., `memoryjs-deploy`) once API stability is declared
- Effort: medium-high. **Gated**: API-stability declaration

#### 20. GraphQL support
- Build on top of REST layer once `RestRouter` is fleshed out
- Effort: medium. **Gated**: user pull

### Priority 5 — long horizon

#### 21. GPU acceleration
- CUDA-accelerated similarity search, batch embedding generation, parallel graph algorithm execution
- `src/search/Node2Vec.ts` source comments explicitly defer GPU; CPU-only envelope currently covers ~10 M entities
- Effort: very high. **Deferred**: CPU envelope is sufficient for now

#### 22. Real-time collaboration transport
- CRDT primitives + collaboration synthesis + conflict resolution all shipped
- WebSocket / SignalR transport layer to make multi-user editing live still pending
- Effort: very high. **Out of scope** for core library — build on top via MCP server or sibling package

#### 23. GraphSAGE for inductive learning
- node2vec shipped (`BiasedRandomWalk` + `SkipGramTrainer`); GraphSAGE adds a TensorFlow/PyTorch dependency
- Effort: very high. **Out of scope** — adds heavy ML dep for marginal capability gain over node2vec

#### 24. Knowledge graph completion (predict missing relations)
- Pattern detection + anomaly detection shipped; predictive relation-completion not started
- Effort: very high. **Speculative** — needs concrete user motivation

#### 25. Clawvault — out of scope
- Separate concept, 4-phase plan from `CLAWVAULT_IDEAS.md` / `CLAWVAULT_IMPLEMENTATION_PLAN.md`
- Per `GAP_ANALYSIS_VS_SUPERMEMORY.md`: "Out of scope for core library; better suited as separate packages or MCP tools"
- **Spin out** as `memoryjs-clawvault` sibling repo when there's pull

### Competitive research — brainapi2-inspired additions (2026-07-24)

> **Status update (same day):** R1–R5, R7, R9 ✅ shipped on this branch — `EventManager`
> (`ctx.eventManager`), `explain: true` evidence paths (`EvidencePathBuilder`),
> `RelationConsolidator` + pipeline stage, `memory audit` CLI + ingest manifests with
> `observationMeta.sourceRef` provenance, `mode: accurate|balanced|lightweight` + token
> accounting, `lookFor` neighbor ranking + `findPathWithin`, `memory doctor`.
> Still open: **R6** (polarity synergies — awaiting demand validation) and **R8**
> (MCP meta-tool — belongs to the `memory-mcp` package, not this repo).

> Source: exploration of [Lumen-Labs/brainapi2](https://github.com/Lumen-Labs/brainapi2) (Python/FastAPI
> knowledge-graph memory server, LLM agent-swarm ingestion). Ideas below are the *deltas* — features
> where brainapi2 does something MemoryJS genuinely lacks. Rejected as duplicative or off-mission:
> wholesale append-only-never-delete (conflicts with the decay/forgetting pillar), MCP server itself
> (memory-mcp exists), Celery/Redis/OAuth deployment infra, multi-brain scoping (`projectId` covers it),
> document OCR pipeline, chat-agent layer, config-YAML plugin registry (library-shaped extension points
> `IDistillationPolicy`/providers already cover it), and their temporal agent (a stub; MemoryJS is ahead).
> Suggested order: R2 → R4 → R5 → R1 → R3.

#### ~~R1. Event reification — n-ary "triangle" model with first-class event hubs~~ — ✅ shipped
- brainapi2 reifies every action as an event node: `(Actor)-[MADE]->(EventHub)-[TARGETED]->(Target)` +
  `[OCCURRED_WITHIN]` context edges, grouped by a `flow_key`. Fixes the arity limit of flat triples —
  "who did what, to whom, where, when" becomes one queryable unit
- MemoryJS delta: `Relation` is a flat triple; episodic memory stores events as entities but without
  role-typed edges. Fit: an `EventManager` minting `entityType:'event'` entities with `actor_of` /
  `target_of` / `occurred_in` / `occurred_at` relations + `flowKey` tag — pure convention layer over
  existing storage; `GraphTraversal` + `TemporalSearch` are the query substrate; `IOManager.ingest()`
  is the producer. Effort: **M**

#### ~~R2. Traceable reasoning paths in query answers (`explain: true`)~~ — ✅ shipped
- brainapi2's `/retrieve/context` returns the answer **plus the graph path that derived it** (`triples`,
  hop dicts with `via_uuid` breadcrumbs, depth/hop caps, truncation flag) — evidence paths instead of
  opaque similarity hits
- MemoryJS delta: all the ingredients exist (Dijkstra/all-paths, hybrid scoring, causal chains) but no
  search API returns *why*. Add `explain: true` to `HybridSearchManager`/`LLMSearchExecutor` annotating
  results with `evidencePaths: { nodes, relations, viaQueryTerm }[]`. Best differentiator-per-effort of
  this batch — the core argument for graph memory over vector RAG. Effort: **M**

#### ~~R3. Relation-level consolidation with corrective feedback (Janitor pattern)~~ — ✅ shipped
- brainapi2's Janitor validates new relationships against a 2nd-degree-neighbor snapshot and feeds
  structured corrections back to the writer (≤3 iterations); semantic edge dedup via embedding
  similarity >0.90 on relation descriptions
- MemoryJS delta: consolidation/dedup is entity/observation-centric; relations get no semantic dedup,
  no neighborhood validation, no corrective loop. Fit: `RelationConsolidator` stage in
  `ConsolidationPipeline` — exact-key tier, embedding-similarity tier via `EmbeddingService`, optional
  `LLMProvider` validation tier (mirrors the `LLMQueryPlanner` optional-provider pattern). Guards the
  graph as LLM-driven ingestion grows. Effort: **M**

#### ~~R4. Queryable provenance: audit query API + source-chunk linkage~~ — ✅ shipped
- brainapi2 exposes provenance as a retrieval surface (`/retrieve/changelogs` with filters,
  `/retrieve/text-chunks` linking every fact to the source text that produced it)
- MemoryJS delta: `AuditLog` is write-only (no query API) and observations don't record their ingestion
  source. (a) `ctx.auditQuery({ entity?, opType?, timeRange?, text?, limit })` + `memory audit` CLI —
  Effort: **S**; (b) `sourceRef` on observations written by `ingest()` (chunk id into an ingest
  manifest) so evidence paths (R2) extend answer → relation → observation → source chunk — Effort: **M**

#### ~~R5. Ingestion cost/quality dial (`mode: accurate | balanced | lightweight`)~~ — ✅ shipped
- brainapi2 runs its whole swarm under one mode switch (full extraction + validation loops vs
  important-entities-only, skip validation), with per-stage token accounting
- MemoryJS delta: `ingest()`/`MemoryDistiller` pick LLM-vs-heuristic by provider *presence*, not by
  caller intent, and report no cost. Add `mode` to `IngestOptions` (lightweight = heuristics only;
  balanced = LLM extract, no validation; accurate = LLM extract + R3 consolidation pass) + token-usage
  summary in the ingest result. Effort: **S**

#### R6–R9. Second tier (validate demand before scheduling)
- **R6 Polarity-aware synergies**: `polarity` on entities + `findSynergies()` blending embedding and
  bridge-structure similarity to find allied/*opposing* entities (their `entity_sibilings.py` weights
  direct ×1.30 / indirect ×0.70). Needs evidence agent users want alliance/opposition queries. Effort: M
- ~~**R7 NL-guided neighbor retrieval**~~ — ✅ shipped: `lookFor?: string` on traversal/neighbor options, ranking
  candidate neighbors by embedding similarity to a free-text description of the desired connection.
  Small, high-utility for agent tool use. Effort: S
- **R8 Self-documenting MCP meta-tool**: a `get_search_operation_instructions`-style tool teaching the
  calling LLM the recommended search workflow at runtime, + a bounded read-only structured-query escape
  hatch. Validate against memory-mcp's current surface. Effort: S
- ~~**R9 `memory doctor` preflight**~~ — ✅ shipped: CLI diagnostics for the documented gotchas — Node version,
  `better-sqlite3` ABI (`NODE_MODULE_VERSION` mismatch), `dist/workers/` presence, embedding-provider
  reachability, strict-literal env flags. Effort: S

### Research track — Memorilla (2026-10-18), audited against `src/`

> Full audit and acceptance criteria: [`docs/archive/roadmap/MEMORILLA_LATENT_MEMORY_PLAN.md`](../archive/roadmap/MEMORILLA_LATENT_MEMORY_PLAN.md) §3–§4.
> Planning only. Paper numbers are the authors' Qwen results, not targets.

> Source: Fallahpour et al., *Memorilla: Latent Semantic Memory for LLMs*, arXiv:2610.21375 (15 Oct 2026).
> FactKG Table 11: 84.33% vs 80.43% full context at 108× fewer document tokens. TextWorld §6.1: avg@3
> 0.186 → 0.242, memory tokens supplementing the same history. Code: <https://github.com/snap-stanford/memorilla>.

Most of the paper's *system shape* is already in this repo. Chunks are entities (`IOManager.ingest` + `Entity.contentHash` + `idx_entities_content_hash`). Vectors have a table (`SQLiteStorage.embeddings`, `SQLiteVectorStore`). Packing has a budget (`ContextWindowManager.retrieveForContext`, `TokenBreakdown`, `enforceDiversity`, `MemoryFormatter.formatWithSalienceBudget`). Ranking has hybrid search (`HybridSearchManager` over `SemanticSearch` + `RankedSearch` TF-IDF + optional `GraphRankPrior`). On SQLite, `RankedSearch` already narrows candidates with `SQLiteStorage.fullTextSearch` (FTS5 `bm25()`). `BM25Search` is a second, unwired caller of that method. Turns already append via `MemoryEngine.addTurn`. Soft tokens and GRPO are dropped: no class accepts hidden states.

What is actually missing is wiring and two fields:

#### E1. ~~Point semantic search at the embeddings table~~ — ✅ shipped
- With `SQLiteStorage`, `ManagerContext.semanticSearch` calls `createVectorStore('sqlite', this.storage, model)` (`src/search/VectorStore.ts`). The `embeddings` table is the live store. JSONL stays `InMemoryVectorStore`.
- `SemanticSearch.indexAll` skips unchanged entities. It re-embeds an entity when its hash differs from the nullable `embeddings.contentHash` column that `storeEmbedding` writes. The hash is `entity.contentHash`, or a SHA-256 of the embedding text when the entity has none.
- Tests: `tests/unit/search/SemanticSearch.test.ts` and `tests/unit/search/VectorStore.test.ts`. No new module.

#### E2. ~~Candidate-token ratio, optional slot cap, query rank via hybrid search~~ — ✅ shipped
- `ContextPackage` reports `sourceTokens` and `compressionRatio` (`src/types/agent-memory.ts`). The ratio is 1 when nothing is excluded.
- `ContextRetrievalOptions.maxSlots` caps the result. Unset means no cap. The cap applies in `prioritize`, `retrieveForContext` and `retrieveWithBudgetAllocation`.
- `ContextWindowManager.setHybridSearch()` attaches a `HybridSearchManager`. When `SalienceContext.queryText` is set, `retrieveForContext` orders candidates by hybrid rank before the salience cut. `composeHops: 1` adds one-hop neighbors of the top hits. `MEMORY_CONTEXT_HYBRID_RANKING=true` (default `false`) makes `ctx.contextWindowManager` call `setHybridSearch` with the hybrid search manager. `AgentMemoryManager` is not covered.
- Tests: `tests/unit/agent/ContextWindowManager.test.ts`.

#### E3. ~~Finish `SummarizationService`'s provider~~ — ✅ shipped
- `SummarizationService.summarize(texts, query?)` takes an optional query. `LLMSummarizationProvider(llm, maxTokens)` sends the texts and the query to an `LLMProvider` and clips the reply to the word limit. The caller passes the provider in code: `new SummarizationService(config, { llmProvider })`.
- `ContextRetrievalOptions.summarizeExcluded` (off by default) makes `retrieveForContext` return one summary of the excluded entities in `ContextPackage.excludedSummary`. A summarizer must be attached with `ContextWindowManager.setSummarizer()`. The summary is not counted in `totalTokens`. `ProfileConfig.retrieval.summarizeExcluded` sets the default.
- No production code calls `setSummarizer()`. Default retrieval output is unchanged.
- Tests: `tests/unit/agent/SummarizationService.test.ts` and `tests/unit/agent/ContextWindowManager.test.ts`.

#### E4. ~~Question-type profiles~~ — ✅ shipped
- `ContextProfile` has `lookup` (query starts with who, which, when or where) and `synthesis` (query starts with why or how). `ContextProfileManager.inferProfile` checks them after the four task profiles.
- `ProfileConfig.retrieval.composeHops` is applied by `ContextWindowManager.applyProfile` when the caller leaves `composeHops` unset. The shipped presets leave `retrieval` unset, so default retrieval does not change.
- Tests: `tests/unit/agent/ContextProfileManager.test.ts`.

#### E5. ~~Repeat count per session~~ — ✅ shipped
- `MemoryEngine.getRepeatedTurnCount(sessionId)` returns the number of turns that the dedup chain rejected for the session in this process. It counts only dedup-chain rejections.
- The count is not persisted. `deleteSession` resets it.
- Tests: `tests/unit/agent/MemoryEngine.test.ts`.

Suggested order: **E1 → E2**. E3 has shipped as a library API. No new store, no latent adapter, no FactKG download.

### Research track — EMMA (2026-10-29), audited against `src/`

> Planning only. Benchmark figures in the abstract are the authors' results. This track leaves those benchmarks unscheduled.

> Source: Niu, Liu, Yu, and Klinkner, *EMMA: Structured Episodic Memory for Multi-Agent Workflow Synthesis*, arXiv:2610.35966. Abstract: <https://arxiv.org/abs/2610.35966>.
>
> Abstract (update rule): "EMMA makes the ownership and admissibility of updates explicit: a reflector assigns each diagnosed failure to the scope owning its correction and proposes one edit within it, and backbone-independent guards keep every accepted edit scoped, incremental and bounded." The abstract also reports the best overall result on KramaBench, AppWorld, and BBEH, up to 32.5% over the strongest of ACE, GEPA, EvoMAS, and ADAS, with 17–38% fewer training executions than the most efficient baseline.
>
> Loop this section evaluates, and nothing wider: after a failed task, a reviewer blames one component and makes one small, guarded edit to it. The abstract's controller-routing memory, inheriting specialists, and per-step skill pool are a multi-agent workflow synthesizer. This library does not gain that system from the items below.

Three candidate ideas were checked against `src/`. **M1–M3 all shipped in v4.4.0** ([CHANGELOG.md](../../CHANGELOG.md#440---2026-10-30)). The subsections below keep the original audit text; implementation evidence is cited at the end of each milestone.

#### M1. ~~Name one blamed component on the failure record~~ — ✅ shipped

**Already covered.** A structured failure of task, attempt, and outcome is already stored and is already retrievable on a later run.

- `FailureRecord` (`src/types/agent-memory.ts`) keeps the task in `context`, the attempt in `attempted`, the outcome in `failure_mode`, a free-text diagnosis in `root_cause`, the retrieval key in `applicability_hint`, `lifecycle` (`open` | `resolved`), and `sourceSessionId`.
- `FailureManager.record` and `FailureManager.lookupForTask` (`src/agent/FailureManager.ts`) persist that record and score later tasks by substring overlap on `applicability_hint`, `context`, and `attempted`.
- `FailureDistillation.distillFromSession` (`src/agent/FailureDistillation.ts`) runs only when the session entity's `outcome` is `'failure'`, walks `EpisodicRelations.CAUSED_BY`, and returns a `DistilledLesson` whose `causeChain` is a list of episode names.
- `EpisodicMemoryManager.createEpisode`, `getTimeline`, and `addCausalLink` (`src/agent/EpisodicMemoryManager.ts`) store the attempt itself.
- `PGTrajectory` (`src/types/proceduralGraph.ts`) records `taskId`, `revisionId`, `steps`, `score`, and `outcome` for one procedural-graph run. `ToolAffordanceManager.recordOutcome` (`src/agent/ToolAffordanceManager.ts`) records one tool call as `success` | `failure` | `partial`.

**Gap.** Nothing on `FailureRecord` points at exactly one component. `root_cause` is prose. `causeChain` is a list. `lookupForTask` cannot answer "which failures blamed this procedure, heuristic, or plan node?"

**Builds on.** `FailureRecord`, `FailureManager.record`, `FailureManager.lookupForTask`, `isFailureMemory`. The id is an existing handle: an entity `name` (including heuristic ids and `ProcedureStore` procedure / procedure-step names), a node id that `PlanManager.findNode` can resolve, or a `PGNode.id` inside a loaded `PGSnapshot`.

**New pieces.** Add optional `blamedComponent: { kind: 'entity' | 'heuristic' | 'procedure' | 'plan-node' | 'pg-node'; id: string }` to `FailureRecord`. The type holds one id. `record` rejects an empty id. It also rejects an id the kind's existing getter cannot resolve: `storage.getEntityByName` for `entity`, `heuristic`, and `procedure`; `PlanManager.findNode` for `plan-node`; the snapshot's `nodes` for `pg-node`. Add `FailureManager.lookupByComponent(id, options?)` beside `lookupForTask`, same status filter, match on `blamedComponent.id` only. Records that omit the field keep today's `lookupForTask` scoring and stay out of `lookupByComponent`.

**Acceptance.** A record written with one resolved component id round-trips through `lookupByComponent` and through `getAll`. A second component cannot be represented on the same record. An unknown id is rejected at `record` time. A record with no `blamedComponent` keeps the current `lookupForTask` token score and is absent from `lookupByComponent`.

**Tests.** Extend `tests/unit/agent/FailureManager.test.ts`: round-trip, unknown-id rejection, status filter, and a `lookupForTask` case that stays green when the new field is absent.

Effort: **S**.

**Shipped (v4.4.0).** `FailureRecord.blamedComponent`, `FailureManager.lookupByComponent` (`src/agent/FailureManager.ts`); `PlanManager.findNodeOwners` (`src/agent/PlanManager.ts`); tests `tests/unit/agent/FailureManager.test.ts`.

#### M2. ~~One guarded edit, saved as a new version and linked to that failure~~ — ✅ shipped

**Already covered.** Versions, history, and audit retention already exist. M2 writes through those chains. Existing delete APIs stay available to their current callers.

- Entity chain fields `version`, `parentEntityName`, `rootEntityName`, `isLatest`, `supersededBy` live on `Entity` (`src/types/types.ts`). `ContradictionDetector.supersede` (`src/features/ContradictionDetector.ts`) creates the next entity and sets the previous `isLatest: false` and `supersededBy`. `EntityManager.getVersionChain` and `getLatestVersion` (`src/core/EntityManager.ts`) read the chain. `SearchFilterChain.entityPassesFilters` (`src/search/SearchFilterChain.ts`) drops `isLatest === false` unless `includeSuperseded` is set. Tests: `tests/unit/core/entity-manager-version-chain.test.ts`, `tests/unit/search/search-filter-chain-versioning.test.ts`.
- Procedural-graph revisions already keep history: `PGSnapshot.revisionId` and `parentRevisionId` (`src/types/proceduralGraph.ts`), `ProceduralGraphState.listRevisions` / `loadRevision` (`src/agent/procedural/graph/backing/ProceduralGraphState.ts`), and `ProceduralGraphEvolution.run` (`src/agent/procedural/graph/ProceduralGraphEvolution.ts`), which records every round on `PGRoundRecord` and rejected proposals on `PGRejectionRecord`.
- `AuditLog.append` and `AuditLog.query` (`src/features/AuditLog.ts`) record mutations. `RelationManager.invalidateRelation` ends a relation and leaves the row. `DecisionManager.supersede` versions a decision. `HeuristicExtractionStage.runOnResolution` (`src/agent/ConsolidationPipeline.ts`) mints a new heuristic from a resolved failure; it does not edit the blamed component.
- Delete and archive APIs stay on their current callers: `SemanticForget.forgetByContent`, `DecayEngine.forgetWeakMemories`, `HeuristicManager.remove`, `EntityManager.deleteEntities`, `ArchiveManager.archiveEntities`. `applyGuardedEdit` is a separate caller and leaves the previous version stored.

**Gap.** A new version is not stamped with the failure that caused it. `supersede` takes observations and no failure id. `PGRoundRecord` points at a run and a score, and it does not point at a `FailureRecord.id`. A single call can also change more than one component: `ProceduralGraphRefiner.proposeEdits` (`src/agent/procedural/graph/ProceduralGraphRefiner.ts`) accepts a `PGEditSet` of `add_nodes`, `delete_nodes`, `add_edges`, and `delete_edges`. `HeuristicManager.reinforce` rewrites confidence on the same row.

**Builds on.** M1's `blamedComponent`. For an entity-backed component (heuristic, procedure step, plan, or plain entity), `ContradictionDetector.supersede` and `EntityManager.getVersionChain`. For a `pg-node`, one child `PGSnapshot` committed through `IProceduralGraphBacking` with `parentRevisionId` set to the retained revision. `AuditLog.append` for the write. `FailureManager.markResolved` stays the way a failure is closed after the edit exists.

**New pieces.** One function, `applyGuardedEdit`, in a new module `src/agent/GuardedComponentEdit.ts`:

1. Load the failure. Require `blamedComponent`. Refuse the call when it is absent.
2. Apply one bounded change to that id only. Entity path: the same version fields `supersede` writes (`version`, `parentEntityName`, `rootEntityName`, `isLatest`), plus one observation or one scalar field, and a new optional `causedByFailureId` on the new entity equal to `FailureRecord.id`. `supersede` does not accept that id or an initial `lifecycleStatus` today, so extend it with those two optional arguments rather than cloning the method. Procedural-graph path: one node-text or one edge-text change on the blamed `PGNode.id`, committed as a child revision. Refuse a `PGEditSet` that adds or deletes a node, touches any other id, or changes more than one text field.
3. Leave the previous version in place. The function does not call `deleteEntities`, `forgetByContent`, `forgetWeakMemories`, `HeuristicManager.remove`, or `ArchiveManager.archiveEntities`.
4. Append one audit entry whose target is the new version and whose metadata names the failure id.

**Acceptance.** One call yields one new version of the blamed id. `getVersionChain` (entity) or `loadRevision` (graph) still returns the previous version. The new version's `causedByFailureId` equals the failure id. A call whose payload names any other id throws before a write. A payload with two field changes throws before a write. A payload that deletes the old version throws before a write.

**Tests.** New `tests/unit/agent/GuardedComponentEdit.test.ts` on a temp graph: chain length grows by one, the old entity reloads, `causedByFailureId` matches, a second target is rejected, and a delete-shaped payload is rejected with no storage change. One procedural-graph case on `InMemoryProceduralGraphBacking`: the child snapshot's `parentRevisionId` is the previous revision, and `listRevisions` returns both.

Effort: **M**. Depends on M1.

**Shipped (v4.4.0).** `applyGuardedEdit` and `causedByFailureId` (`src/agent/GuardedComponentEdit.ts`); `ContradictionDetector.supersede` `SupersedeOptions` (`src/features/ContradictionDetector.ts`); tests `tests/unit/agent/GuardedComponentEdit.test.ts`.

#### M3. ~~Start that edit as draft, publish it when a later task succeeds, archive it otherwise~~ — ✅ shipped

**Already covered.** Trust labels, numeric confidence, working-memory promotion, and decay already exist. M3 calls `EntityStatus` and those scorers. It adds no parallel enum.

- `EntityStatus` is `'draft' | 'published' | 'archived'` (`src/types/types.ts`), with `ENTITY_STATUS_TRANSITIONS`. `draft → published`, `draft → archived`, `published → archived`, and `archived → published` are legal. `published → draft` is not. `EntityStateMachine.transition` (`src/core/EntityStateMachine.ts`) enforces that. `EntityManager.updateEntity` calls it before writing `lifecycleStatus`. `DEFAULT_ENTITY_STATUS` is `'published'`, and a missing `lifecycleStatus` is treated as published. `SearchFilterChain.entityPassesFilters` keeps only `published` unless the caller passes `lifecycleStatus`. The field comment already defines `draft` as in-flight, `published` as live, and `archived` as removed from default search while the entity remains stored.
- `TrustLevel` (`'ground-truth' | 'verified' | 'inferred' | 'unverified'`), `inferTrustLevel`, and `compareTrustLevel` (`src/types/agent-memory.ts`) rank provenance. `ConflictResolver.resolveTrustLevel` and `CollaborativeSynthesis.resolveConflicts` (`strategy: 'trust_level'`) consume that order. `AgentEntity.confidence` and `confirmationCount` are the numeric belief. `HeuristicManager.reinforce` and `recordContradiction` move confidence in place. `ProcedureManager.refineProcedure` updates a procedure's success rate in place. `WorkingMemoryManager.promoteMemory` moves `working` to `episodic` or `semantic` (`promotedAt`, `promotedFrom`). `SessionManager` does that at session end when `promoteOnEnd` is set. `ProspectivePromotionStage` promotes a fired intention to an episodic entity.
- Removal of weak memory is a different operation: `DecayEngine.forgetWeakMemories`, `SemanticForget.forgetByContent`, `FreshnessManager` (TTL and confidence reports), and `ArchiveManager.archiveEntities` (copies matches into a compressed archive and removes them from the live graph). `FailureManager.markResolved` closes the failure record. `ProceduralGraphEvolution` promotes a candidate revision to head when its validation mean improves; that rule stays the graph's own.

**Gap.** `ContradictionDetector.supersede` creates the new version without `lifecycleStatus`, so the new version is immediately published. No writer moves `draft → published` because a later task that used this version succeeded, and no writer moves it to `archived` because that later task failed, while keeping the row. `published → draft` is illegal, so a follow-up `updateEntity` cannot demote a version `supersede` has already created.

**Builds on.** M2's new version. `EntityManager.createEntities` (initial `lifecycleStatus: 'draft'` is accepted; the transition guard runs on update). `EntityManager.updateEntity` plus `EntityStateMachine.transition`. `EntityManager.getVersionChain`. `SearchFilterChain.entityPassesFilters`. `RelationManager.createRelations` for the evidence edge (`metadata` already exists on `Relation`). When the blamed component is a heuristic, `HeuristicManager.reinforce` on publish. Optional: set `source.trustLevel` to `'verified'` on publish so `resolveTrustLevel` already prefers it. Procedural-graph head promotion stays inside `ProceduralGraphEvolution`; M3 does not add a second rule on `PGHead`.

**New pieces.** In `applyGuardedEdit`, pass `lifecycleStatus: 'draft'` into the create path (the optional argument from M2). Add two methods on the same module:

- `noteHelped(versionName, taskId)` — `updateEntity` to `published`, then `createRelations` of type `helped_task` from the version to `taskId` (the later task's episode or session name). If the version is a heuristic, call `reinforce`.
- `retire(versionName, taskId, reason)` — `updateEntity` to `archived`, then a `retired_after` relation whose `metadata.reason` is `reason`. The entity stays in storage. `getVersionChain` still returns it.

Default search interaction: `entityPassesFilters` hides `isLatest === false` and hides `draft`. A draft latest version would hide the previous published version too. Extend the versioning branch so that, when the latest entity is `draft`, the newest ancestor with `lifecycleStatus` published or unset still passes. Trial retrieval uses `getLatestVersion` and `lookupByComponent`, which do not apply this filter. `getLatestPublished(name)` on `EntityManager` walks `getVersionChain` and returns that ancestor for callers that want trusted memory only.

**Acceptance.** The version M2 writes has `lifecycleStatus: 'draft'`. Default search returns the previous published ancestor and omits the draft. `getLatestVersion` returns the draft. After `noteHelped`, the draft is `published`, default search returns it, a `helped_task` relation points at `taskId`, and a heuristic's `support` has increased by one. After `retire`, default search omits it, `getVersionChain` still contains it, and a `retired_after` relation stores `reason`. An entity that never went through `applyGuardedEdit` keeps its current status and its current search behavior. `noteHelped` on an already published version follows `EntityStateMachine` (published → published is a no-op; published → draft throws and is not the API).

**Tests.** Extend `tests/unit/agent/GuardedComponentEdit.test.ts` for the initial `draft`. Extend `tests/unit/search/search-filter-chain-versioning.test.ts` with a chain whose latest is `draft` and whose parent is `published`: default filters return the parent. New cases for `noteHelped` and `retire` assert status, the relation, the heuristic `support` bump, and that `retire` does not call a delete (entity still loads by name).

Effort: **M**. Depends on M2.

**Shipped (v4.4.0).** `applyGuardedEdit` creates `lifecycleStatus: 'draft'` versions; `noteHelped` / `retire` (`src/agent/GuardedComponentEdit.ts`); `EntityManager.getLatestPublished` (`src/core/EntityManager.ts`); draft-head visibility via `SearchFilterChain.publishedAncestorsOfDraftHeads` (`src/search/SearchFilterChain.ts`); tests `tests/unit/agent/GuardedComponentEdit.test.ts`, `tests/unit/search/search-filter-chain-versioning.test.ts`.

Suggested order: **M1 → M2 → M3** (complete). No new store, no new status enum, no workflow synthesizer, no benchmark harness.

---

### Research track — EmbodiEvo (2026-12-05), audited against `src/`

> Planning only. Benchmark figures in the abstract are the authors' results, not targets for this library.

> Source: Gu, Chen, Hu, Jiang, Zhang, Yi, Zhang, Ge, and Wang, *EmbodiEvo: Continual Experience Evolution for Self-Improving Embodied Agents*, arXiv:2612.03276. Abstract: <https://arxiv.org/abs/2612.03276>.
>
> The paper's Compositional Experience Graph (CEG) is a directed state-transition graph: nodes are environmental states, edges are reusable experiences (the know-how for the corresponding state transition), and a shared node is what relates two experiences. State-Grounded Experience Composition matches the current and target states to nodes and retrieves directed paths of experiences connecting them, including experiences that came from different tasks. Joint Experience Evolution uses execution trajectories and usage feedback to plan coordinated edits to experiences and their relations, then a separate reviewer checks each proposed edit before it is applied. Experience-use records log whether a retrieved experience was adopted or rejected and the downstream outcome of the run; adoption alone is not treated as successful execution.
>
> The abstract reports gains of 9.0%, 5.7%, and 10.0% over the strongest baselines on EB-Habitat, EB-ALFRED, and EmbodiedCLBench. Those numbers stay with the paper.

This library is not an embodied agent. The items below take the paper's memory-organization ideas and map them onto modules that already exist. They do not add a robotics runtime, a vision-language-action policy, or those benchmarks.

Four candidate ideas were checked against `src/`. A graph, a path finder, an evolution loop with a structural reviewer, experience extraction, world-state snapshots, and several feedback writers already exist. The open work is the polarity the CEG uses (states as nodes, experiences as edges), composition from a current state to a target state, and a use log that separates adoption from outcome.

**Already in the repo (dropped or narrowed, not scheduled again):**

- The knowledge graph already stores entities and relations, and already finds paths between entities: `GraphTraversal` (`src/core/GraphTraversal.ts`) exposes BFS, DFS, shortest path, `findPathWithin`, and all-paths. `EvidencePathBuilder` (`src/search/EvidencePathBuilder.ts`) returns shortest evidence paths from query anchors to a search hit. Those are entity-to-entity paths, not state-to-state experience composition.
- `ProceduralGraph` (`src/agent/procedural/graph/ProceduralGraph.ts`, contracts in `src/types/proceduralGraph.ts`) is already a directed graph with `PGNode` kinds `ACTION` | `SKILL` | `REASONING` | `STATE` and `PGEdge` fields `condition`, `guidance`, and `pitfalls`. Localization is `locate` plus `neighborhood` (`ProceduralGuidance` in `src/agent/procedural/graph/ProceduralGuidance.ts`). The polarity is inverted relative to a CEG: most nodes are actions or skills; edges are labelled relations (`LEADS_TO`, `TRIGGERS`, `PROVIDES_INPUT_FOR`, `CONVERGES_TO`), not first-class `Experience` objects.
- Joint graph evolution and a structural reviewer already exist. `ProceduralGraphEvolution.run` (`src/agent/procedural/graph/ProceduralGraphEvolution.ts`) proposes node and edge edits, validates the candidate, and keeps it only when the validation score improves. `validateSnapshot` / `prepareCandidate` (`src/agent/procedural/graph/ProceduralGraphValidator.ts`) and `proposeEdits` (`src/agent/procedural/graph/ProceduralGraphRefiner.ts`) are the propose/review split for structural checks. Rounds are recorded as `PGRoundRecord` (`accepted` | `rejected-validation` | `rejected-structural` | …). This is not usage-feedback-driven evolution, and the reviewer does not check consistency against stored experiences.
- Trajectories can already be turned into experiences: `ExperienceExtractor` (`src/agent/ExperienceExtractor.ts`) exposes `extractFromContrastivePairs`, `abstractPattern`, `learnDecisionBoundary`, `clusterTrajectories`, and `synthesizeExperience`, with `ExperienceType` `'heuristic' | 'procedure' | 'constraint' | 'preference'`.
- A current-state snapshot already exists: `WorldModelManager.getCurrentState` (`src/agent/world/WorldModelManager.ts`) builds a `WorldStateSnapshot` (`src/agent/world/WorldStateSnapshot.ts`) from the live entity graph. `validateFact` and `predictOutcome` delegate to `MemoryValidator.validateConsistency` and `CausalReasoner.findEffects`.
- Access and success feedback already exist, but none of them is a planning-time adopt/reject log paired with a later outcome: `AccessTracker` (`src/agent/AccessTracker.ts`) records access frequency and recency; `noteHelped` / `retire` (`src/agent/GuardedComponentEdit.ts`) publish or archive a guarded-edit version and write `helped_task` / `retired_after`; `HeuristicManager.reinforce` / `recordContradiction` (`src/agent/HeuristicManager.ts`); `ProcedureManager.refineProcedure` (`src/agent/procedural/ProcedureManager.ts`) updates an EWMA success rate; `ToolAffordanceManager.recordOutcome` (`src/agent/ToolAffordanceManager.ts`); `PGTrajectory.outcome` (`src/types/proceduralGraph.ts`). `DecayEngine` and `ImportanceScorer` already adjust importance from access and reinforcement, not from adopt-plus-outcome records.
- Relation-level consolidation already exists: `RelationConsolidator` (`src/agent/RelationConsolidator.ts`). Fact consistency already exists: `MemoryValidator.validateConsistency` (`src/agent/MemoryValidator.ts`).

#### EE1. State-as-node, experience-as-edge CEG view over the procedural graph

**What.** A view (or thin convention layer) in which nodes are world states and edges are reusable `Experience` records: the know-how for getting from one state to another. Shared state nodes are what relate experiences that came from different tasks. This is an additional projection, not a second graph store.

**Why.** EmbodiEvo's CEG uses that polarity so composition and joint evolution have an explicit place to attach (arXiv:2612.03276). `ProceduralGraph` already has a `STATE` node kind and guidance text on edges, but experiences are not first-class transition edges and states are not the default node.

**Builds on.** `ProceduralGraph`, `PGNode` / `PGEdge` / `PGSnapshot` (`src/types/proceduralGraph.ts`), `Experience` / `ExperienceExtractor.synthesizeExperience` (`src/agent/ExperienceExtractor.ts`), `WorldStateSnapshot` and `WorldModelManager.getCurrentState` (`src/agent/world/`), and the existing procedural-graph backings (`src/agent/procedural/graph/backing/`). Prefer a `STATE` node convention and an edge payload that points at an `Experience` (or a heuristic / procedure entity) over a new collection.

**Scope / phase.** Priority 3–4 research track; effort **M**. After EE4's use-log shape is sketched, so edges have a place to hang adoption and outcome counts.

**Not in scope.** Replacing `ProceduralGraph`. A new storage backend. An embodied simulator or benchmark harness. Changing the paper-attested `PGBuiltInRelation` vocabulary as a breaking change.

#### EE2. State-grounded composition: path search from current state to target state

**What.** Match the current state and a target state to CEG nodes, then retrieve directed paths of experience edges that connect them, including edges that originated in different tasks. Use that path as guidance alongside existing semantic / hybrid search, not instead of it.

**Why.** State-Grounded Experience Composition is how EmbodiEvo chains stored experience across tasks (arXiv:2612.03276). `GraphTraversal.findPathWithin` and `EvidencePathBuilder` already find paths between entities. `ProceduralGraph.locate` plus `neighborhood` localizes the last action. Neither composes experience edges from a current world state to a goal state.

**Builds on.** `GraphTraversal.findPathWithin` and shortest-path / all-paths (`src/core/GraphTraversal.ts`) as the traversal implementation; `EvidencePathBuilder` (`src/search/EvidencePathBuilder.ts`) for a path result shape; `WorldModelManager.getCurrentState` to ground the start node; `ProceduralGraph.outgoing` / `locate` / `neighborhood` and `ProceduralGuidance` to attach the path to existing guidance. EE1 supplies the state/experience view this search walks.

**Scope / phase.** Priority 3–4; effort **M**. Depends on EE1.

**Not in scope.** A second pathfinder written from scratch. A new vector index. Replacing `HybridSearchManager` or `SemanticSearch`.

#### EE3. Feed usage feedback and a consistency review into the existing evolution loop

**What.** When proposing edits to experiences and to the state nodes that relate them, take execution trajectories *and* EE4 use records into account, and run a consistency review against stored experiences before applying the edit. Reuse the existing propose → validate → evaluate loop; do not start a parallel evolution engine.

**Why.** EmbodiEvo jointly evolves experiences and their relations from trajectories plus usage feedback, and a separate reviewer checks each proposed edit for validity and consistency with existing experiences (arXiv:2612.03276). `ProceduralGraphEvolution` already jointly edits nodes and edges and already rejects structurally invalid or non-improving candidates. It does not consume adopt/reject-plus-outcome records, and `prepareCandidate` is a structural reviewer, not a consistency check against stored experiences.

**Builds on.** `ProceduralGraphEvolution.run`, `PGEvolutionDependencies.rollout` / `evaluate` / `refiner`, `proposeEdits`, `prepareCandidate` / `validateSnapshot`, `PGRejectionRecord`, `RelationConsolidator`, `MemoryValidator.validateConsistency`, and `GuardedComponentEdit.applyGuardedEdit` for bounded, reviewed writes. EE4 is the new input.

**Scope / phase.** Priority 3–4; effort **M**. Depends on EE4 and EE1.

**Not in scope.** A second evolution orchestrator. Replacing `ProceduralGraphValidator` or the score-based accept rule. Auto-applying reviewer-rejected edits.

#### EE4. Experience-use log: adopted or rejected, plus downstream outcome

**What.** When a retrieved experience (or heuristic, procedure, or CEG edge) is considered for a task, record whether it was adopted or rejected at planning time, and later record whether that task succeeded. Query and decay logic may treat a high adopt rate with a poor outcome as a demotion signal. Adoption alone is not success.

**Why.** EmbodiEvo's experience-use records bind the planning-time decision to the realized outcome and explicitly do not treat adoption as evidence of successful execution (arXiv:2612.03276). The writers listed under "Already in the repo" each capture a slice (access, post-hoc "helped", success rate, tool outcome) but not that pair.

**Builds on.** `AccessTracker` for the write path and per-entity history shape; `noteHelped` / `retire` and the `helped_task` / `retired_after` relations as the post-hoc lifecycle analogue (do not overload `noteHelped` into meaning "adopted"); `PGTrajectory.outcome`; `ProcedureManager.refineProcedure`; `ToolAffordanceManager.recordOutcome`; `HeuristicManager.reinforce` / `recordContradiction`; `DecayEngine` / `ImportanceScorer` as the consumers that can demote on repeated adopted-then-failed use. A new record type (or observation convention) should point at an existing entity or `PGEdge`, a task id, `adopted` | `rejected`, and an outcome filled in later.

**Scope / phase.** Priority 3; effort **S–M**. Suggested first item in this track, because EE1 and EE3 hang counts and update policy off this record.

**Not in scope.** Replacing `AccessTracker` or `noteHelped`. Treating a search hit, or a mere access, as an adoption. Telemetry leaving the process.

Suggested order: **EE4 → EE1 → EE2 → EE3**. No new store, no embodied benchmark harness, no replacement of `ProceduralGraph`.

---

### Research track — Hatchery (2026-12-06), audited against `src/`

> Planning only. Benchmark and scaling figures in the post are Hatchery's own claims, not targets for this library.

> Source: Kumar, *The bitter lesson for agent memory*, Hatchery, 2 Dec 2026. <https://hatchery.build/blog/the-bitter-lesson-for-agent-memory>.
>
> The post's argument is that write-time encoding and consolidation guess future queries and drop task-relevant information. The alternative is an immutable raw event log that the agent searches itself at query time, with compression deferred until a question needs it. In Hatchery's setup the agent ran SQLite FTS5 full-text search and read-only SQL over that log (plus a verbatim window read, and a `describe` of event types and fields). The proposed design is a hierarchy of derived views over the log: **L0** is a hot cache of materialised views, zero hops away, sized by access frequency; **L1** is an index of high-scent pointers one hop away (the post's examples are FTS5 snippets, query results, table names, and episode summaries); **L2** is the lossless event log, the source of truth, with unlimited capacity.
>
> Hatchery claims that this raw-log approach beats or matches specialised memory systems on the major memory benchmarks they ran (DolphinBench, LongMemEval V1 and V2, BEAM up to 10M tokens, Continual Learning Bench) and that scores improve with model capability, especially as history grows. Those numbers stay with the post.

MemoryJS is a library, not Hatchery's Tardigrade harness. The items below map the post's memory-organization ideas onto modules that already exist. They do not add a benchmark harness, a general SQL console over the knowledge-graph database, or a requirement to remove write-time consolidation.

**Already in the repo (dropped or narrowed, not scheduled again):**

- **L2, the append-only raw interaction log, already exists.** `InteractionLog` (`src/agent/harness/InteractionLog.ts`, format in `src/agent/harness/InteractionLogFormat.ts`) is an append-only JSONL sidecar of model turns, tool calls, tool outputs, notes and feedback, addressed as `e<n>`. Public methods are `append`, `read`, `range` (a verbatim window of addresses, analogous to Hatchery's `sessions_read`), `search`, `select`, and `stats`. Recursa already exposes two of those to an agent: `recursa.log.append` and `recursa.log.select` (`src/adapters/RecursaToolAdapter.ts`, schemas in `src/adapters/recursaToolSchemas.ts`). The log itself is not re-proposed.
- **`InteractionLog.search` is not the FTS5 / SQL surface the post describes.** It ranks inline content by Jaccard token overlap, optionally averaged with a `SemanticSimilarityProvider` (`setSemanticSearch`). Spilled records are matched on their inline prefix only. There is no FTS5 index on the log, and no read-only SQL tool over it.
- **FTS5 and BM25 already run over the knowledge graph, not over `InteractionLog`.** `SQLiteStorage.fullTextSearch` (`src/core/SQLiteStorage.ts`) uses FTS5 `bm25()` on entity and observation text, via `node:sqlite` (`src/core/nodeSqliteAdapter.ts`). `RankedSearch` narrows candidates with that method. `BM25Search` (`src/search/BM25Search.ts`) is a second, unwired caller of it. `PostgreSQLStorage.fullTextSearch` is the Postgres analogue. The CLI `search --ranked` path (`src/cli/commands/search.ts`) and `SearchManager` / `HybridSearchManager` remain the graph search surface.
- **Graph events, episodes, and turns are not a substitute for the lossless log.** `EventManager` (`src/agent/events/EventManager.ts`) reifies actions as mutable `entityType: 'event'` hubs. `EpisodicMemoryManager.createEpisode` (`src/agent/EpisodicMemoryManager.ts`) and `MemoryEngine.addTurn` (`src/agent/MemoryEngine.ts`) write episode and turn entities. `TransitionLedger` (`src/core/TransitionLedger.ts`) and `AuditLog` (`src/features/AuditLog.ts`) are append-only trails of *graph mutations* and audits, not of raw agent experience. SQLite WAL (`journal_mode = WAL` in `SQLiteStorage.initialize`) is a durability setting, not L2.
- **Write-time compression already exists and is not being removed.** `TrajectoryCompressor`, `DistillationPipeline`, `ConsolidationPipeline`, and `SummarizationService` encode and consolidate into the graph. The Hatchery claim is that this path should not be the only way to answer a later question; the raw log should remain searchable. No item below deletes those modules.
- **L0 / L1 as they exist today are not views over the event log.** `LRUHotTier` / `TieredIndex` / `DiskWarmTier` / `BrotliColdTier` (`src/search/tiered/`) are a hot/warm/cold *search-index* hierarchy. `QueryPlanCache` (`src/search/QueryPlanCache.ts`) caches query plans. `AccessTracker` (`src/agent/AccessTracker.ts`) records entity access and exposes `getFrequentlyAccessed` / `getRecentlyAccessed` for decay and ranking (`DecayEngine`, `ImportanceScorer`), not materialised answers with citations back to `e<n>` addresses. `SessionQueryBuilder` (`src/agent/SessionQueryBuilder.ts`) filters session entities in the graph.

**Relation to EmbodiEvo (EE1–EE4).** The two tracks compose rather than compete. EE1–EE3 are derived know-how (a state/experience view, path composition, and evolution of those edges). Hatchery's L2 is the lossless log those derivations should cite and must not replace. EE4's adopt/reject-plus-outcome records are a use log on retrieved items, not L2 itself; they can later size an L0 cache (access frequency) and should point at an `InteractionLog` address or an EE1 edge. H1 (agent search over L2) is independent of EE1–EE4 and can ship first. H2/H3 should treat EE1 experiences and episode summaries as L1 pointers into L2, and should use EE4 (when it exists) as a frequency signal for L0, without overloading `noteHelped` or `AccessTracker.recordAccess` into meaning "adopted."

#### H1. Agent-callable FTS5 search and read-only SQL over `InteractionLog`

**What.** Give the agent the same closed-loop retrieval Hatchery used on the raw log: full-text search that returns ranked snippets with log addresses, a verbatim window read (already `range` at the library layer), a schema/`describe` of record kinds and fields, and read-only SQL over a projection of the log. Expose those next to the existing `recursa.log.append` and `recursa.log.select` tools. Compress or summarise only when a question needs it, then keep the log intact.

**Why.** This is the post's core "bitter lesson" result: agentic FTS5 plus SQL over an unsummarised event log, with compression deferred to query time (Hatchery, 2 Dec 2026). The log and two of the four tool shapes already exist; FTS5, SQL, `range`, and `describe` are not on the agent surface, and `InteractionLog.search` is Jaccard rather than FTS5.

**Builds on.** `InteractionLog.append` / `read` / `range` / `search` / `select` / `stats` (`src/agent/harness/InteractionLog.ts`); `recursa.log.append` and `recursa.log.select` (`src/adapters/RecursaToolAdapter.ts`, `src/adapters/recursaToolSchemas.ts`); the FTS5 pattern in `SQLiteStorage.fullTextSearch` and `nodeSqliteAdapter` (`src/core/nodeSqliteAdapter.ts`) as the index implementation to reuse or mirror, not as a query over the entity tables; `durableAppendFile` / the existing JSONL sidecar layout, so L2 stays the same files.

**Scope / phase.** Priority 3 research track; effort **M**. Suggested first item in this track.

**Not in scope.** A general SQL tool against `SQLiteStorage` or the knowledge-graph tables. Write or DDL statements. Replacing `InteractionLog.search`'s Jaccard API without a compatibility path. A new log format. Reproducing Hatchery's benchmark suite.

#### H2. L1 scent index: pointers from snippets, queries, and summaries back to `e<n>`

**What.** Build a thin index of high-scent pointers into L2: FTS snippets and saved query results that carry log addresses, plus episode or session summaries that link to the raw records they compress (the shape the post cites from Codex). One hop from the pointer to the verbatim log, not a second source of truth.

**Why.** Hatchery's L1 is what reduces search hops into the log: FTS5 snippets, query results, table names, and episode summaries (Hatchery, 2 Dec 2026). Graph FTS and `SummarizationService` already exist, but they do not point at `InteractionLog` addresses.

**Builds on.** H1's FTS snippets and query results; `SummarizationService` (`src/agent/SummarizationService.ts`) for the summary text; `EpisodicMemoryManager.createEpisode` and `MemoryEngine.addTurn` as optional entity faces for a summary, with a new citation to `e<n>` rather than a new store; `EvidencePathBuilder` only as a precedent for "hit plus path," not as the log index itself. EE1 experiences, when they exist, should cite the same addresses.

**Scope / phase.** Priority 3–4; effort **M**. Depends on H1.

**Not in scope.** Using the knowledge-graph FTS index as a stand-in for the log index. Summaries that drop the raw log. A wiki product (Hatchery's sleep-time wiki is a scaffold for weaker models in their CL-Bench arm, not a required MemoryJS surface). `AgentReflectionManager` already covers reflection notes.

#### H3. L0 materialised views sized by access frequency

**What.** Cache frequently needed derived answers (materialised views) in the hot path, each with references to the L2 records they were derived from, and size or evict that cache by how often those views are actually used. Zero hops for the hot set; a miss falls through to H1.

**Why.** Hatchery's L0 is a hot cache of materialised views, sized by access frequency, so a repeated fact (their example is a user's location when booking a meeting) is not re-searched in the log every turn (Hatchery, 2 Dec 2026). `AccessTracker` and `LRUHotTier` already track frequency and evict, but not over log-backed views.

**Builds on.** `AccessTracker.recordAccess` / `getFrequentlyAccessed` / `getRecentlyAccessed` (`src/agent/AccessTracker.ts`) for the frequency signal — or EE4 use records, once they exist, as a stricter signal that distinguishes adoption from mere access; `LRUHotTier` (`src/search/tiered/LRUHotTier.ts`) for eviction mechanics, without overloading the search-index tier; `DecayEngine` / `ImportanceScorer` as optional consumers. Each cached view should store the `e<n>` citations from H1/H2.

**Scope / phase.** Priority 4; effort **S–M**. Depends on H1 (and benefits from H2 and EE4).

**Not in scope.** Replacing `LRUHotTier`'s role in `TieredIndex`. Treating a search-index hit, or `AccessTracker.recordAccess` on a graph entity, as a materialised log view. Telemetry leaving the process.

Suggested order: **H1 → H2 → H3**. No new log store, no general SQL over the graph database, no removal of `ConsolidationPipeline` or `TrajectoryCompressor`, no Hatchery benchmark harness.

---

## Status Summary

| Track | Outstanding items |
|-------|-------------------|
| **Agent memory** (Phase 3B finish + Phase 2 expansions) | _(none outstanding — Tool Affordance Memory shipped v2.0.x per [`docs/archive/roadmap/TOOL_AFFORDANCE_PLAN.md`](../archive/roadmap/TOOL_AFFORDANCE_PLAN.md); merge/strip observation-dedup actions deferred as design follow-ups)_ |
| **Dedup** | _(none outstanding — entity-level observation dedup shipped v2.0.x; merge/strip actions deferred as design follow-ups)_ |
| **Backends** | MEM-06 concrete vector DBs (MEM-05 PostgreSQL **shipped v2.6.0** — `PostgreSQLStorage`) |
| **Search** | Query DSL frontend (spell correction shipped v2.0.x — `src/search/SpellChecker.ts`) |
| **Integration** | Elasticsearch, REST API polish, framework adapters, GraphQL |
| **Enterprise** | Distributed coordinator, cloud-native artefacts, GDPR tooling, encryption layer |
| **Long horizon** | GPU, GraphSAGE, KG completion, real-time WS transport, affective tagging (deferred P3) |
| **Latent memory (Memorilla)** | _(E1–E5 shipped v4.4.0; E3 is library-only — `src/` does not call `setSummarizer()`.)_ Soft tokens and GRPO dropped. See [`docs/archive/roadmap/MEMORILLA_LATENT_MEMORY_PLAN.md`](../archive/roadmap/MEMORILLA_LATENT_MEMORY_PLAN.md). |
| **Failure-edit loop (EMMA)** | _(M1–M3 shipped v4.4.0 — see EMMA research track above.)_ |
| **Experience composition (EmbodiEvo)** | EE4 use log (adopt/reject plus downstream outcome; adoption is not success); EE1 CEG view (states as nodes, experiences as edges) over `ProceduralGraph`; EE2 state-to-state path composition; EE3 usage-feedback and consistency review inside `ProceduralGraphEvolution`. Path finding, procedural-graph evolution, experience extraction, world snapshots, and existing feedback writers are already present and are not re-proposed. See the EmbodiEvo research track above. |
| **Raw-log search (Hatchery)** | H1 agent-callable FTS5 and read-only SQL over `InteractionLog` (plus `range` / `describe` on the existing Recursa log tools); H2 L1 pointers from snippets, queries, and summaries back to `e<n>`; H3 L0 materialised views sized by access frequency. The append-only log, graph FTS5, index tiers, and write-time consolidators already exist and are not re-proposed. Complements EE1–EE4: L2 stays lossless, derived experiences and EE4 use records cite it. See the Hatchery research track above. |
| **Out of scope** | Clawvault (sibling repo), sensory buffer (covered by ingest pipeline), Memorilla soft-token injection and in-core GRPO, EmbodiEvo robotics runtime / VLA policies / EB-Habitat–style benchmarks |

**Genuinely active P1/P2 items: 3** (MEM-06 external vector drivers, query DSL frontend, REST API polish remainder). Everything else is gated, strategic, or long-horizon.

---

## Dependency Strategy

### Current dependencies (zero runtime dependencies)
The `dependencies` block of `package.json` is empty. `node:sqlite` (Node ≥ 22.16.0) is the SQLite backend, so there is no native addon to rebuild. Peer dependencies (`@huggingface/transformers`, `pg`, `yaml`) stay optional at runtime:

- `@huggingface/transformers` — local embedding provider (optional peer)
- `pg` — `PostgreSQLStorage` (optional peer)
- `yaml` — optional peer

In-repo replacements from the dependency-reduction track (PRs #290–#320): CLI argument parsing (`src/cli/parseArgs.ts`), Zod-subset schemas (`src/utils/schema.ts`), the English date parser (`src/search/enDate/`), table rendering (`src/cli/plainTable.ts`), color output (`src/cli/ansi.ts`), worker pool on `node:worker_threads` (`src/utils/threadPool.ts`), `RunExclusiveMutex` (`src/utils/RunExclusiveMutex.ts`), and the task scheduler.

### Adding new dependencies

Net-new runtime dependencies require:
1. Clear justification tied to a roadmap item above
2. Bundle-size impact assessment (`tsup` build-size delta)
3. License compatibility check (MIT / Apache 2.0 / BSD only)
4. Security audit (`npm audit` + manual review of maintainer reputation)
5. Test impact (does it require new test-environment setup?)

Dev dependencies face a lighter bar but still need justification beyond "it would be nice."

### Why dependencies are kept minimal

- Lower attack surface (fewer transitive packages to audit)
- Faster `npm install` on user machines
- Smaller bundle size for downstream consumers
- Less coordination work on version bumps

---

## Breaking Change Policy

### Stability tiers
- **`@stable`** — covered by SemVer; breaking changes require a major version bump + migration guide
- **`@beta`** — may break between minor versions with CHANGELOG entry
- **`@internal`** — no stability guarantee; safe to refactor freely

### What we don't break
- Core `Entity` / `Relation` / `KnowledgeGraph` interfaces
- Search-result ranking algorithms without prior deprecation
- JSONL storage format (always backward-readable)
- Public methods on `ManagerContext`, `EntityManager`, `RelationManager`, `ObservationManager`, `SearchManager`

### What we will break (with deprecation)
- Internal manager wiring patterns
- Experimental APIs (`@beta`-tagged)
- Performance heuristics (algorithm-level changes)

### Gradual rollout pattern
1. Mark old API `@deprecated` with migration pointer
2. Ship the new API alongside the old one for ≥1 minor version
3. Remove the old API in the next major version

---

## Contributing to the Roadmap

This roadmap is a living document. To propose features:

1. Open an issue with the `roadmap` label
2. Describe the use case and expected benefits
3. Indicate preferred priority tier
4. Include implementation considerations if known

Items reaching P1/P2 must have:
- A concrete user need or compliance requirement driving them
- A rough effort estimate
- A clear "done" definition (what observable behaviour ships)

---

## References

### Research papers

- **Luo, J., Tian, Y., Cao, C., et al. (2026)**. ["From Storage to Experience: A Survey on the Evolution of LLM Agent Memory Mechanisms."](https://www.preprints.org/manuscript/202601.0618/v2) *Preprints.org*, doi:10.20944/preprints202601.0618.v2
  - Proposes three-stage evolutionary framework: Storage → Reflection → Experience
  - Sourced the Phase 3B design (3B.1–3B.7 all now shipped; 3B.8 remains)
- **Fallahpour, A., Idehpour, P., Kothapalli, V., Mounier, N., Wu, S., Pardis, S., and Leskovec, J. (2026).** ["Memorilla: Latent Semantic Memory for LLMs."](https://arxiv.org/abs/2610.21375) arXiv:2610.21375. HTML: <https://arxiv.org/html/2610.21375>. Site: <https://memory.stanford.edu/>.
  - Write-once embeddings and a K = 16 soft-token readout for a frozen LLM
  - Audited in [`docs/archive/roadmap/MEMORILLA_LATENT_MEMORY_PLAN.md`](../archive/roadmap/MEMORILLA_LATENT_MEMORY_PLAN.md). E1–E5 shipped v4.4.0 (SQLite `embeddings` wiring, `ContextPackage` compression fields, hybrid-ranked retrieval, summarizer API, question-type profiles, repeat-turn count). Soft-token injection is dropped.
- **Niu, R., Liu, K., Yu, R., and Klinkner, K. (2026).** ["EMMA: Structured Episodic Memory for Multi-Agent Workflow Synthesis."](https://arxiv.org/abs/2610.35966) arXiv:2610.35966.
  - A reflector assigns each diagnosed failure to the scope that owns the correction and proposes one guarded edit inside that scope.
  - Audited in the EMMA research track above. M1–M3 shipped v4.4.0 (`blamedComponent`, `applyGuardedEdit` / `causedByFailureId`, `noteHelped` / `retire` / `getLatestPublished`, draft-head search filters).
- **Gu, Z., Chen, Y., Hu, Z., Jiang, R., Zhang, Z., Yi, L., Zhang, W., Ge, Y., and Wang, B. (2026).** ["EmbodiEvo: Continual Experience Evolution for Self-Improving Embodied Agents."](https://arxiv.org/abs/2612.03276) arXiv:2612.03276.
  - A Compositional Experience Graph with states as nodes and experiences as edges; state-grounded path composition; joint evolution of experiences and relations from trajectories and usage feedback, with a separate reviewer; adopt/reject logs that also record downstream outcome.
  - Audited in the EmbodiEvo research track above. Procedural graphs, entity path finding, experience extraction, world snapshots, and several feedback writers already exist. Open work is EE1–EE4: the CEG view, state-to-state composition, a use log that separates adoption from outcome, and feeding that log plus a consistency review into the existing evolution loop.
- **Kumar, A. (2026).** ["The bitter lesson for agent memory."](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory) Hatchery, 2 Dec 2026.
  - Keep an immutable raw event log and let the agent search it at query time (FTS5 and read-only SQL); defer compression until a question needs it; derive L0 materialised views and L1 scent pointers over that log.
  - Audited in the Hatchery research track above. `InteractionLog` and `recursa.log.append` / `select` already provide L2 and two agent tools. Graph FTS5, index tiers, and write-time consolidation already exist. Open work is H1–H3: agent-callable FTS5 and read-only SQL over the log, L1 pointers back to `e<n>`, and an L0 cache of log-backed views.

### Companion documents

- [CHANGELOG.md](../../CHANGELOG.md) — per-version history of shipped features
- [`docs/planning/FUTURE_FEATURES_IMPLEMENTATION_PLAN.md`](../planning/FUTURE_FEATURES_IMPLEMENTATION_PLAN.md) — per-phase task ledger for the perf & scale track
- [`docs/roadmap/future_features.md`](./future_features.md) — companion roadmap with the §1–§15 narrative framing
- [`docs/archive/roadmap/MEMORY_TYPES_EXPANSION.md`](../archive/roadmap/MEMORY_TYPES_EXPANSION.md) (archived) — Phase 1 design (prospective memory, ✅ shipped)
- [`docs/archive/roadmap/MEMORY_TYPES_EXPANSION_PHASE_2.md`](../archive/roadmap/MEMORY_TYPES_EXPANSION_PHASE_2.md) (archived) — Phase 2 planning (catalog-driven candidate set: failure-memory hardening / plan / trust hierarchy / tool affordance / reflection)
- [`docs/architecture/DEPENDENCY_GRAPH.md`](../architecture/DEPENDENCY_GRAPH.md) — auto-generated dependency map; source of truth for what exists in `src/`
- [`docs/roadmap/GAP_ANALYSIS_VS_MEMPALACE.md`](./GAP_ANALYSIS_VS_MEMPALACE.md), [`GAP_ANALYSIS_VS_SUPERMEMORY.md`](./GAP_ANALYSIS_VS_SUPERMEMORY.md) — comparative analysis against adjacent projects
- [`docs/archive/roadmap/MEMORILLA_LATENT_MEMORY_PLAN.md`](../archive/roadmap/MEMORILLA_LATENT_MEMORY_PLAN.md) (archived) — Memorilla (arXiv:2610.21375) summary, codebase audit, and enhancements E1–E3
