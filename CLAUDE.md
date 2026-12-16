# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

MemoryJS is a TypeScript knowledge graph library for managing entities, relations, and observations with advanced search capabilities. It supports multiple storage backends (JSONL, SQLite) and provides features like hierarchical organization, graph algorithms, and hybrid search. Requires Node.js >= 22.16.0 as the production runtime. Development uses Bun 1.4+ as the package manager (`bun.lock`).

## Common Commands

Bun is the package manager and script driver (`bun.lock` is authoritative).
Node remains the production runtime for the published package.

```bash
# Install
bun install             # Install from bun.lock (use --frozen-lockfile in CI)

# Build
bun run build           # Compile TypeScript to dist/
bun run build:watch     # Watch mode compilation
bun run clean           # Remove dist/ directory

# Test
bun run test            # Run all tests once
bun run test:watch      # Watch mode
bun run test:coverage   # Run with coverage report

# Run a single test file
bunx vitest run tests/unit/core/EntityManager.test.ts

# Type checking
bun run typecheck       # Check types without emitting

# Tools (utilities in tools/ directory; tools/*/ still use npm lockfiles)
bun run tools:install   # Install tool subdependencies
bun run tools:build     # Build all tools

# Run tools directly
node tools/create-dependency-graph/create-dependency-graph.ts  # Generate dependency docs
node tools/chunking-for-files/chunking-for-files.ts split <file>  # Split large files
node tools/chunking-for-files/chunking-for-files.ts merge <manifest.json>  # Merge back

# Skip performance benchmarks
SKIP_BENCHMARKS=true bun run test

# Gates (run before commit, alongside lint and typecheck)
bun run tools:check-duplicates                 # Duplicate-module check
bun run tools:check-census                     # Dependency census check
bun run audit:plans                            # Plan-doc audit (dry-run, exits 0; add --strict to fail on pending flips)
repo-tools check . --docs=docs/architecture    # Verification tables vs a fresh graph
repo-tools docs check src                      # Doc-comment gate (exits 1 on a MUST issue)
```

## Architecture

### Module Organization

```
src/
├── adapters/  # REST router, API-key auth middleware, rate limiter, LangChain/MCP observers, Recursa tool surface (RecursaToolAdapter), AMR tool surface (AmrToolAdapter)
├── agent/     # Agent Memory System (sessions, working memory, episodic, decay, artifacts, distillation, role profiles, entropy, consolidation scheduler, collaborative synthesis, failure distillation, cognitive load, visibility, MemoryEngine + ImportanceScorer)
│   └──        # subfolders: bootstrap/ causal/ collaboration/ evaluation/ events/ harness/ knowledge/ learning/ procedural/ rbac/ reconstruction/ retrieval/ skills/ world/
├── cli/       # CLI commands (bin: `memory` / `memoryjs`)
├── core/      # Storage backends, entity/relation/observation managers, transactions, RefIndex, ManagerContext
│   └──        # context/: the lazy-getter facades ManagerContext delegates to (see Key Patterns)
├── search/    # Search algorithms (BM25, TF-IDF, fuzzy, semantic, hybrid, temporal, LLM-planned)
├── features/  # Import/export, compression, analytics, archiving, freshness, audit, governance
├── security/  # API-key store, ABAC policy, PII redaction, row-level filters
├── sqlite.ts  # `./sqlite` subpath entry (SQLiteStorage, preloadSQLiteStorage, registerSQLiteStorage)
├── utils/     # Caching, errors, indexing, batch processing
├── types/     # TypeScript interfaces (Entity, Relation, ArtifactEntity, etc.)
└── workers/   # Worker pool for CPU-intensive tasks (Levenshtein)
```

### Key Components

**ManagerContext** (`src/core/ManagerContext.ts`): Central facade providing lazy-initialized access to all managers:
```typescript
// JSONL storage (default)
const ctx = new ManagerContext('./memory.jsonl');

// SQLite storage (set MEMORY_STORAGE_TYPE=sqlite env var)
const ctx = new ManagerContext('./memory.db');

ctx.entityManager       // Entity CRUD + tags
ctx.relationManager     // Relation CRUD
ctx.observationManager  // Observation CRUD
ctx.hierarchyManager    // Entity hierarchy (parent/child, ancestors, descendants)
ctx.searchManager       // All search operations (incl. searchByTime())
ctx.rankedSearch        // TF-IDF/BM25 ranked search
ctx.graphTraversal      // Path finding, centrality, connected components
ctx.ioManager           // Import/export/backup/restore
ctx.tagManager          // Tag aliases and management
ctx.analyticsManager    // Graph statistics and validation
ctx.compressionManager  // Duplicate detection, entity merging
ctx.archiveManager      // Entity archival to compressed storage
ctx.semanticSearch      // Vector similarity (requires embedding provider)
ctx.temporalSearch      // Natural language time-range search (in-repo English date parser)
ctx.freshnessManager    // TTL/confidence freshness reporting
ctx.auditLog            // governanceManager.auditLog (the AuditLog instance governance writes to)
ctx.streamingExporter(path) // StreamingExporter factory bound to one output file: new instance per call, not cached
ctx.governanceManager   // Governance policies + audit transactions; lazy getter always available. When MEMORY_GOVERNANCE_ENABLED='true' (strict literal, read at first entityManager access), ManagerContext also wires governance hooks into EntityManager so createEntities/updateEntity/batchUpdate/deleteEntities/renameEntity are policy-checked (GovernanceError on denial) + audited (fire-and-forget append; audit failure never fails the write). Audit log path: MEMORY_AUDIT_LOG_FILE, else <basename>-audit.jsonl sidecar.
ctx.refIndex            // Named reference index for O(1) entity lookup
ctx.semanticForget      // Two-tier deletion (exact → semantic fallback)
ctx.queryNaturalLanguage(text) // LLM-planned query decomposition; provider set first via ctx.llmQueryPlanner({ llmProvider }); no env var
ctx.agentMemory()       // Agent Memory System facade (incl. agentMemory().collaborativeSynthesis: CollaborativeSynthesis over the same storage + salience engine)
ctx.procedureManager    // 3B.4 Procedural Memory (steps as procedure-step entities + has_step/precedes/has_fallback relations; a name that differs from the id is a procedure-name companion linked by has_name; deleteProcedure removes all of it)
ctx.createProceduralGraph(config) // Procedural Graph factory (sessions, guidance, offline evolve)
ctx.graphRankPrior      // Cached normalized-PageRank ranking signal (event-invalidated, degree fallback)
ctx.hybridSearchManager // Semantic + lexical + symbolic (+ optional graph channel) layered search
ctx.causalReasoner      // 3B.6 Causal Reasoning (findCauses/findEffects/counterfactual)
ctx.roleAssignmentStore // η.6.1 RBAC role grants registry
ctx.rbacMiddleware      // η.6.1 RBAC policy (checkPermission)
ctx.worldModelManager   // 3B.7 World Model orchestrator (snapshots + diff)
ctx.activeRetrieval     // 3B.5 Active Retrieval (iterative query rewriting)
ctx.reconstructiveMemory() // MRAgent Cue–Tag–Content associative memory + active multi-step reconstruction
ctx.eventManager        // R1 event reification: actions as event hub entities (actor_of/targeted/occurred_in), flow grouping, whoDidWhat()
ctx.skillManager        // Recursa RS-2 skill registry (semantic blending is used when `ctx.semanticSearch` has been initialised before the first `skillManager` access; `MEMORY_EMBEDDING_PROVIDER=none` disables it)
ctx.instructionSets     // Recursa RS-5 role-scoped instruction sets (history via transitionLedger when enabled)
ctx.knowledgeRepository // Recursa RS-5 snapshots, revisions, loadForContext(); composes skillManager + instructionSets + failureManager; heuristics/reflections/project context enter K only as snapshot `memoryRefs`; loadForContext orders instructions → skills → failure lessons
ctx.skillPublisher      // Recursa RS-3 atomic SKILL.md publish/import over skillManager
ctx.learningLoop(deps)  // Recursa RS-18/RS-21 learning loop factory: fresh independent loop per call. learn / start route to the recursive learner when tasks > leaf threshold (opts.leafThreshold, else MEMORY_LEARNING_LEAF_THRESHOLD, else 20) or split is set with > 1 task; next / submit drive leaf runs (throw for a recursive trace); plan / submitChild / merge / reflect drive recursive runs; status → state + report; childDriver(id) for subagent hosting
ctx.bootstrapper(deps)  // Recursa RS-10..RS-13 bootstrapper factory: map corpus → coverage boundaries → exploration notes → practice tasks → optional learn via learningLoop; new instance per call
```

**v1.9.0 Additions:**
- `RelationManager.invalidateRelation()` — mark relations as ended (temporal validity)
- `RelationManager.queryAsOf(entity, date)` — time-travel queries
- `RelationManager.timeline(entity)` — chronological relation history
- `ContextWindowManager.wakeUp()` — 4-layer memory stack (~600 token wake-up context); accepts optional `compress` parameter for token-efficient loading, and optional `knowledge` (a `KnowledgeRepository`) + `taskHint` (Recursa RS-27): shared instructions extend L0 and matched skills extend L1 within each layer's remaining budget
- `ContextWindowManager.compressForContext()` — n-gram context compression with §-code legend, three levels (light/medium/aggressive)
- `ContextWindowManager.compressEntitiesForContext()` — entity-aware compression wrapper
- `IOManager.ingest(input, options)` — conversation ingestion pipeline (format-agnostic)
- `AgentMemoryManager.writeDiary() / readDiary()` — per-agent persistent journal
- Default embedding provider: `local` (Transformers.js, no API key needed; needs the optional peer dependency `@huggingface/transformers`)

**Storage Layer** (`src/core/StorageFactory.ts`): Two backends selected via `MEMORY_STORAGE_TYPE` env var:
- `GraphStorage` (JSONL, default): Human-readable, in-memory caching, atomic writes via temp file + rename
- `SQLiteStorage`: FTS5 full-text search with BM25, WAL mode, ACID transactions, on Node's built-in `node:sqlite` (behind the better-sqlite3-shaped facade in `src/core/nodeSqliteAdapter.ts`)

**Search System** (`src/search/`): Layered search architecture:
- **Text search**: `BasicSearch` (substring), `BooleanSearch` (AND/OR/NOT with AST), `FuzzySearch` (Levenshtein via worker pool, N-gram pre-filtered)
- **Ranked search**: `RankedSearch` (TF-IDF via `TFIDFIndexManager`), `BM25Search` (Okapi BM25 with stopwords)
- **Semantic search**: `SemanticSearch` + `EmbeddingService` + `IVectorStore` (`InMemoryVectorStore`, `SQLiteVectorStore`) / `QuantizedVectorStore` (requires embedding provider). With `SQLiteStorage`, `ctx.semanticSearch` uses `SQLiteVectorStore`. Vectors live in the `embeddings` table. `initialize()` loads them. Restarts skip unchanged entities. A change of `contentHash` (or of the embedding text, for an entity without one) triggers one re-embed. JSONL storage keeps `InMemoryVectorStore`.
- **Hybrid search**: `HybridSearchManager` + `HybridScorer` + `SymbolicSearch` - combines semantic, lexical, symbolic, and (opt-in) graph-connectivity signals; `GraphRankPrior` provides cached normalized PageRank with one-hop neighbor expansion (`expandNeighbors`)
- **Temporal search**: `TemporalQueryParser` (in-repo English date parsing) + `TemporalSearch` — `searchByTime()` on SearchManager
- **LLM-planned search**: `LLMQueryPlanner` (NL → `StructuredQuery`) + `LLMSearchExecutor` — optional `LLMProvider`, keyword fallback
- **N-gram index**: `NGramIndex` (trigram + Jaccard similarity) — pre-filter for `FuzzySearch` before Levenshtein
- **Query optimization**: `QueryAnalyzer`/`QueryPlanner`, `QueryCostEstimator`, `QueryPlanCache`, `EarlyTerminationManager`, `ParallelSearchExecutor`
- **Retrieval**: `ReflectionManager` (progressive refinement), `SavedSearchManager`, `SearchSuggestions`, `ProximitySearch` (term proximity scoring)
- **Parsing & logging**: `QueryParser` (query string parsing), `QueryLogger` (query performance logging)
- **Infrastructure**: `TFIDFEventSync` (auto-sync), `OptimizedInvertedIndex`, `IncrementalIndexer`, `EmbeddingCache`, `SearchFilterChain`

**CLI** (`src/cli/`): Command-line interface exposed as `memory` / `memoryjs` binaries (see `bin` in package.json). Built as separate ESM bundle by tsup. Commands split into `commands/{entity,relation,search,observation,tag,hierarchy,graph,io,maintenance,amr}.ts` with shared `helpers.ts`.

**Agent Memory System** (`src/agent/`): Complete memory system for AI agents:
- **Facade**: `AgentMemoryManager` - unified entry point for all agent memory operations
- **Session lifecycle**: `SessionManager`, `SessionQueryBuilder` - start/end/query sessions
- **Memory types**: `WorkingMemoryManager` (short-term with TTL + promotion), `EpisodicMemoryManager` (timeline-based events)
- **Decay & salience**: `DecayEngine`/`DecayScheduler` (TTL-aware decay), `SalienceEngine` (context-aware scoring with `freshnessWeight`)
- **Multi-agent**: `MultiAgentMemoryManager` (visibility controls: private/shared/public), `ConflictResolver`
- **Processing**: `ConsolidationPipeline`, `SummarizationService` (`summarize(texts, query?)`; an LLM provider is passed in code as `{ llmProvider }`, with no environment variable), `PatternDetector`, `RuleEvaluator`
- **Context**: `ContextWindowManager` (token budgeting + distillation), `MemoryFormatter` (`formatWithSalienceBudget()` for proportional allocation), `AccessTracker`
- **Artifacts**: `ArtifactManager` — `createArtifact()` generates stable human-readable names (`toolName-date-shortId`), auto-registers refs; `ArtifactEntity` type + `ArtifactType` union
- **Distillation**: `IDistillationPolicy` interface + `DefaultDistillationPolicy` (relevance + freshness + dedup), `CompositeDistillationPolicy`, `NoOpDistillationPolicy` — wired into `ContextWindowManager`
- **Role profiles** (v1.7.0): `RoleProfiles` — five built-in roles (`researcher`, `planner`, `executor`, `reviewer`, `coordinator`) each with salience weight presets and token budget splits; helpers `getRoleProfile` / `listRoleProfiles` / `resolveRoleProfile` / `createCustomProfile` in `src/agent/RoleProfiles.ts` (no `RoleProfileManager` class exists; `MEMORY_AGENT_ROLE` is reserved and not read)
- **Entropy filtering** (v1.7.0): `EntropyFilter` — Shannon entropy gate that drops low-information memories; integrated as an early `ConsolidationPipeline` stage
- **Consolidation scheduler** (v1.7.0): `ConsolidationScheduler` — background recursive dedup+merge scheduler; runs `ConsolidationPipeline.runAutoConsolidation()` until a fixed point
- **Collaborative synthesis** (v1.7.0): `CollaborativeSynthesis` — graph-neighbourhood merge across agents within N hops; returns unified view with provenance metadata
- **Failure distillation** (v1.7.0): `FailureDistillation` — causal chain lesson extraction from failed episodes; promotes high-scoring observations to semantic memory
- **Cognitive load** (v1.7.0): `CognitiveLoadAnalyzer` — token density + redundancy ratio + observation diversity → `CognitiveLoadReport`; used by `ContextWindowManager` to prune high-load sections
- **Visibility hierarchies** (v1.7.0): `VisibilityResolver` — five-level model (`private` | `team` | `org` | `shared` | `public`) with `GroupMembership` registry
- **Memory Engine** (v1.11.0): `MemoryEngine` — turn-aware conversation memory facade composing over `EpisodicMemoryManager` + `WorkingMemoryManager`. Public API: `addTurn(content, opts)` (dedup-first write with importance scoring + event emission), `checkDuplicate(content, sessionId)`, `getSessionTurns(sessionId, { role?, limit? })` (chronological), `getRepeatedTurnCount(sessionId)` (dedup-chain rejections in this process, not persisted), `deleteSession`, `listSessions`. Four-tier dedup chain: `checkTierExact` (SHA-256 contentHash) / `checkTierPrefix` (50% prefix overlap) / `checkTierJaccard` (token Jaccard ≥ 0.72) / optional `checkTierSemantic` (embedding similarity). Emits `memoryEngine:turnAdded` / `memoryEngine:duplicateDetected` / `memoryEngine:sessionDeleted` on its own `node:events` `EventEmitter`. Companion: `ImportanceScorer` (length × keyword × recent-turn-overlap signals → integer [0, 10]). Wired via `ctx.memoryEngine` lazy getter; `agentMemory(config)` invalidates the cache on re-instantiation.
- **Evaluation (Recursa RS-25/26)** (`src/agent/evaluation/`, `@experimental`): `DeterministicJudge` (rule-based `fact`/`number`/`set-*`/`document` criteria; `free` needs a judge), `LLMRubricJudge` (zod-validated JSON verdicts with per-criterion deterministic fallback; settles promptly on abort), `Evaluator.evaluate(tasks, solver, judge)` → `EvalMetrics` + per-task `Feedback` (duplicate task ids throw; invalid weights → 1 with a note), `stratifiedSplit` (seeded, by difficulty or prior pass rate), `auditRubrics`/`RubricAudit` (placeholder/files/contradicts(advisory)/omits/admits). `AgentMemoryManager.setKnowledgeRepository(repo)` + `wakeUp(options)` feed RS-27 knowledge into wake-up.
- **Reconstructive Memory** (`src/agent/reconstruction/`): MRAgent implementation of *"Memory is Reconstructed, Not Retrieved: Graph Memory for LLM Agents"* (Ji, Li & Hooi, ICML 2026). Models memory as a heterogeneous **Cue–Tag–Content** associative graph `M = (C, V, R)` where associative **tags** bridge fine-grained cues to memory contents, organised into three multi-granular layers (`episodic` / `semantic` / `topic`). Components:
  - `CueTagContentGraph` — the CTC graph with O(1) mapping operators (paper Eq. 5/8/9): `tagsForCue` (φ_{c→g}), `contentsForCueTag` (φ_{(c,g)→v}), `cueTagsForContent` (reverse φ_{v→(c,g)}), `episodesForTopic` (φ_{τ→e}); snapshot round-trip via `toSnapshot`/`fromSnapshot`.
  - `MemoryToolkit` — the seven typed traversal operators (paper Table 4): `queryTagEvents`, `queryConversationTime`, `queryEventKeywords`, `queryEventContext`, `queryPersonalInformation`, `queryPersonalAspect`, `queryTopicEvents`.
  - `MemoryDistiller` — construction pipeline (§3.3/App. B.1): rewrite (pronoun resolution + temporal normalisation + episodic segmentation) → tag + cue extraction → semantic-fact extraction → topic abstraction. Uses an optional `LLMProvider` (paper's App. E prompts) with deterministic heuristic fallback (zero-config), mirroring `LLMQueryPlanner`.
  - `MemoryReconstructor` — **active reconstruction** loop (Algorithm 1): maintains reconstruction state `S(t) = (Z(t), H(t))` and iterates action-selection (`f_select`) → controlled traversal (forward/reverse/topic actions) → routing+prune (`f_route`) → stop, accumulating evidence across reasoning turns. LLM answer synthesis (App. E QA prompt) with extractive fallback.
  - `MemoryGraphBridge` — links the three CTC layers to MemoryJS's live modules (paper §3.2 layer↔cognitive-memory mapping): **episodic** contents → `memoryType:'episodic'` entities stamped with the conversation timestamp so they land on the `EpisodicMemoryManager` timeline (temporally linked `precedes`/`follows`); **semantic** facts → `memoryType:'semantic'` entities anchored to their person entity via a `has_<aspect>` relation and indexed for `SemanticSearch`; **topic** nodes → topic entities linked to constituent episodes via `summarizes` relations. Routing reuses `SemanticSearch.calculateSimilarity` when available (lexical fallback). Driven through the structural `ReconstructiveBacking` interface (real managers or test fakes).
  - `ReconstructiveMemory` — facade: `ingest(turns)` (construction; persists via the bridge when a `backing` is configured) + `reconstruct(query, opts)` (Algorithm 1) + `toolkit` / `memoryGraph` / `toSnapshot` / `lastPersistResult`. Wired via `ctx.reconstructiveMemory(config?)` lazy getter, which **defaults the backing to the context's own `entityManager` / `relationManager` / `semanticSearch`** so reconstructed memory is durable + searchable out of the box (pass `backing: undefined` to opt out). `@experimental`.
- **Recursive self-improvement (Recursa RS-14..RS-18, leaf learner)** (`src/agent/learning/`, `@experimental`): `Diagnoser` (fallback classification or zod-validated LLM; one `FailureManager.record` per trace+task+round via a durable `FailureDedupStore`; abort rejects with `AbortError`), `KnowledgeEditor` (diagnoses → one `KnowledgeRevisionRecord`, untrusted text fenced), `RevisionValidator` (`planValidation` on a `ScratchKnowledge` copy sharing `SkillManager`'s lexical matcher; accept iff fixed > 0 and regressed = 0), `LeafLearner` (resumable `start/next/submit/learn` state machine persisted as chunked `[leaf-state i/n]` observations on a `learning_trace` entity; `stateRev` compare-and-swap = single driver; apply conflicts re-solve the next round, publish is best effort, apply is idempotent), `LearningTrace` (RS-22, action folding under 16 KiB), `LearningAccountant` (RS-23 report persisted on the run, returned as `LearnResult.report`). Wired via `ctx.learningLoop(deps)`.
- **Recursive learner (RS-19..RS-21)** (`src/agent/learning/`, `@experimental`): `SplitStrategies` (`split(name, tasks, ctx)`: byCategory / byFailureMode / bySkill / byTool / auto; auto ranks one-subset partitions last; tie-break reads only the exact `prefer-split:<name>` insight), `RevisionMerger` (dedupe → `RevisionReconcile` (per-child fold, disjoint-field merge, `[conflict]` names only losers) → `RevisionGeneralize` (kind + domain overlap + description Jaccard ≥ 0.5; unique names; never empty domains)), `RecursiveLearner` (resumable `plan → children → merge → reflect`; children learn over a `ChildKnowledgeOverlay`, never live K; the merged revision is validated, applied with OCC (conflict → next round rebases), then every task is re-evaluated on live K and that is `after`; budget split evenly across children; one-subset splits fall through, else one forced leaf), `LearningReflector` (one idempotent `learning` reflection per round), `createInProcessLearnHandler`. Learned skills carry `task:<id>` in `scope.tasks` and are always loaded for their task (`loadForContext({ includeSkillIds, maxSkills })`, default 20).
- **Bootstrapping (RS-10..RS-13)** (`src/agent/bootstrap/`, `@experimental`): `CorpusMapper` (navigation tree from a corpus; non-string loader results and empty or over-long refs are `ValidationError`s; conflicting repeats recorded once), `BoundaryRecorder` (coverage per region, slug collisions rejected), `ExplorationNotes`, `PracticeTaskGenerator`, `Bootstrapper.run` (map → boundaries → notes → practice tasks → optional learn). Wired via `ctx.bootstrapper(deps)`.
- **Harness support** (`src/agent/harness/`, Recursa RS-7..RS-9, `@experimental`): `InteractionLog` (append-only `<basename>-interactions.jsonl` sidecar addressed `e<n>`; large content spills to blobs; `select` returns excerpts with a bounded regex; `search` is Jaccard, blended with a semantic provider when set; single-process), `EvictionIndex` (spilled ranges from `AgentEntity.interactionAddr`, surfaced as `[evicted]` lines by `ContextWindowManager.setEvictionIndex`), `ConcurrencyLimiter` (`runAll` / `runAllWithStats` with abort that also settles in-flight items, `InProcessSubagentRunner`). `ToolCallObserver.setInteractionLog(log, sessionId?)` records tool calls fire-and-forget.

### Data Model

**Entity** (`src/types/types.ts`): Primary graph nodes with:
- `name` (unique identifier), `entityType`, `observations[]`
- Optional `id` (stable opaque UUID, assigned at creation, preserved across updates/renames on both backends; `name` remains the public key — `id` is forward-compat for v2 reference migration)
- Optional: `parentId` (hierarchy), `tags[]`, `importance` (0-10), timestamps
- Optional (v1.6.0): `ttl` (time-to-live for freshness), `confidence` (0.0–1.0 belief strength)
- Optional (v1.8.0): `projectId` (project scoping), `version`/`parentEntityName`/`rootEntityName`/`isLatest`/`supersededBy` (memory versioning)
- Optional (v1.11.0): `contentHash` (SHA-256 of raw turn content; powers `MemoryEngine` Tier 1 exact-equality dedup with O(1) index hit on SQLite via `idx_entities_content_hash`)

**ArtifactEntity** (`src/types/artifact.ts`): Extends `AgentEntity` with `artifactType` (`ArtifactType` union) and stable auto-generated name (`toolName-date-shortId`).

**Relation**: Directed edges with `from`, `to`, `relationType` fields.

### Features (`src/features/`)

- `IOManager`: Import/export in JSON, CSV, GraphML, GEXF, DOT, Markdown, Mermaid formats; `ingest()` for conversation ingestion (v1.9.0)
- `SemanticForget` (v1.8.0): Two-tier deletion (exact match → 0.85 semantic fallback) with audit logging
- `ContradictionDetector` (v1.8.0): Semantic similarity-based contradiction detection with entity versioning
- `StreamingExporter`: Streaming export for large graphs with Brotli compression
- `AnalyticsManager`: Graph statistics, validation, duplicate detection
- `CompressionManager`: Entity merging, graph compression
- `ArchiveManager`: Archive old/low-importance entities
- `TagManager`: Tag alias management and resolution
- `ObservationNormalizer`: Pronoun resolution, relative date anchoring
- `KeywordExtractor`: Keyword extraction from text
- `FreshnessManager`: `calculateFreshness`, `getStaleEntities`, `getExpiredEntities`, `generateReport` — uses `Entity.ttl` and `Entity.confidence`
- `AuditLog`: Immutable JSONL audit trail for all create/update/delete operations
- `GovernanceManager`: `withTransaction` groups audit entries (not atomic; storage is not reverted on throw), `rollback(auditEntryId)`, `GovernancePolicy` (`canCreate`/`canUpdate`/`canDelete`) enforcement
- `RecursaToolAdapter` (`src/adapters/`, Recursa §3.8, `@experimental`): `createRecursaTools(ctx, deps)` exposes the 14 harness tools (`recursa.knowledge.*`, `recursa.skills.publish|import`, `recursa.learn.*`, `recursa.log.append|select`, `recursa.eval.run`) as stateless JSON-in/JSON-out calls; `call` never throws and results are byte-bounded (`maxBytes`, default 64 KiB). Error codes: `invalid_args` (strict schemas; `__proto__`/`constructor`/`prototype` keys refused), `not_found`, `invalid_state`, `not_configured`, `solver_required`, `aborted`, `unknown_tool`, `internal_error`. Skills tools need `deps.publishDir` (relative `dir` only). Result types: `RecursaToolResult` / `RecursaToolDescriptor`.
- `AmrToolAdapter` (`src/adapters/`, `@experimental`): `createAmrTools(ctx, deps)` exposes `amr.context|check|export|import|commit` over one fixed `deps.root`; writes need `deps.allowWrite`; `call` never throws and results are byte-bounded like `RecursaToolAdapter` (`maxBytes`, default 64 KiB). The CLI group is `memory amr ...` (`src/cli/commands/amr.ts`).

### Graph Algorithms (`src/core/GraphTraversal.ts`)

- Shortest path (Dijkstra), all paths enumeration
- Connected components detection
- Centrality metrics: degree, betweenness, PageRank
- Hierarchy traversal: ancestors, descendants, subtrees

### Key Patterns

- Storage abstraction: Both backends implement same interface via duck typing
- Eager core managers: Core managers initialized in constructor as readonly fields
- Lazy agent managers: Agent memory managers (`semanticSearch`, `agentMemory()`, etc.) created on first access
- Event-driven cache invalidation: `GraphEventEmitter` notifies subscribers on changes
- TF-IDF auto-sync: `TFIDFEventSync` keeps index current with storage
- Worker pool: CPU-intensive Levenshtein calculations offloaded to workers (`dist/workers/` built separately by tsup)
- Transaction support: `TransactionManager` (stage ops, `commit()` = full-graph save with backup-based rollback) and `BatchTransaction` / `ctx.batch()` (one load/apply/save under `graphMutex`; with the default `stopOnError: true` nothing is saved after the first failure). See `docs/architecture/API.md`
- Named references: `RefIndex` JSONL sidecar provides O(1) stable-name lookups independent of entity name changes; wired into `EntityManager` by `ManagerContext` so refs remap on `renameEntity` and purge on delete
- Entity rename: `EntityManager.renameEntity(oldName, newName)` — storage-level primitive on both backends that atomically rewrites relation endpoints, children `parentId`, and version-chain fields; emits `entity:renamed` + `entity:deleted`/`entity:created` so derived indexes stay consistent
- Governance: `GovernanceManager` wraps mutations with policy checks and rollback; `AuditLog` appends every operation immutably
- Distillation: `IDistillationPolicy` applied post-retrieval in `ContextWindowManager` before formatting for LLM prompts
- Role-aware salience: `AgentMemoryManager.createRoleAwareSalienceEngine(agentId)` uses the agent's stored role profile (falls back to the `default` profile) for `SalienceEngine` weights
- Context facades: `ManagerContext` delegates lazy getters to the eight `src/core/context/*Facade.ts` files (StorageInfra, Search, AgentMemory, AgentCognition, AgentBookkeeping, KnowledgeGovernance, Learning, Bootstrap); `src/core/context/envBounds.ts` holds the shared env-number bounds those facades use. Each facade resolves members at most once and `peek*` never constructs
- Storage capability guards: `hasDeltaPrimitives` / `hasWriteLock` / `withStorageWriteLock` (`src/core/storageCapabilities.ts`) narrow an `IGraphStorage` before managers use batch delta primitives or `graphMutex`
- Shared env parsing: `src/utils/envConfig.ts` (`readEnvStrictFlag`, `readEnvLooseFlag`, `readEnvNumber`, `readEnvStrictInt`, ...) is the one implementation of the env idioms below
- Observation events: `ObservationManager` emits `observation:added` / `observation:deleted` (only the strings actually added or removed)
- Conditional prospective memory: `ProspectiveMemoryManager` fires `conditional` triggers only through a code-supplied `predicateEvaluator` (`ManagerContextOptions.prospectivePredicateEvaluator`); no env var
- Entropy gate: `EntropyFilter` runs before consolidation; drops observations that do not increase information diversity
- Visibility resolution: `VisibilityResolver` evaluates `GroupMembership` against entity visibility level before returning memories to a requesting agent

### Build Notes

- Uses `tsup` for bundling (ESM + CJS dual output) with 3 separate entry points: library, CLI, workers
- Worker files (`levenshteinWorker.ts`) built separately to `dist/workers/` for dynamic loading
- CLI built separately to `dist/cli/` with `#!/usr/bin/env node` banner
- The SQLite backend uses `node:sqlite`, a Node builtin, so it is never bundled and there is no external entry for it
- `bun run lint` (`oxlint --type-aware src` plus the two project rules in `scripts/check-lint-rules.mjs` / `scripts/lint-rules.mjs`: `src/types` stays a leaf layer, and `storage.updateEntity()` results are never discarded) is the primary lint surface; `bun run typecheck` (bare `tsc --noEmit`) catches type-only issues lint doesn't see. Both should exit 0 before commit.
- Publishable package: `bun run prepublishOnly` runs clean + build + test

## Testing

Test organization:
- `tests/unit/` - Unit tests per module
- `tests/integration/` - Cross-module workflows
- `tests/performance/` - Benchmarks
- `tests/edge-cases/` - Boundary conditions

Vitest with 30s timeout. Coverage excludes `index.ts` barrel files. Custom `per-file-reporter.js` outputs results to `tests/test-results/`.

## Environment Variables

### Core
| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_STORAGE_TYPE` | `jsonl`, `sqlite`, `postgres` | `jsonl` |
| `MEMORY_FILE_PATH` | Custom storage file path | - |
| `MEMORY_SIDECAR_BASE_PATH` | Base path of the sidecar files (saved searches, tag aliases, ref index, audit log, ledger, backups, archives). Required when `MEMORY_STORAGE_TYPE=postgres`: the connection string is no file path. The `sidecarBasePath` option of `ManagerContext` wins | storage path |
| `MEMORY_CLOSE_TIMEOUT_MS` | Strict decimal integer ≥ 0 (ms); other text gives the default; clamped to 2^31 - 1 | `30000` (bound of `closeAsync()`; the `timeoutMs` option wins) |
| `SKIP_BENCHMARKS` | `true`, `false` | `false` |
| `LOG_LEVEL` | `debug`, `info`, `warn`, `error` | (none) |

### Embedding/Semantic Search
| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_EMBEDDING_PROVIDER` | `openai`, `local`, `llamacpp`, `none` | `local` |
| `MEMORY_OPENAI_API_KEY` | API key string | - |
| `MEMORY_EMBEDDING_MODEL` | Model name override | - |
| `MEMORY_AUTO_INDEX_EMBEDDINGS` | `true`, `false` | `false` |

### SQLite read pool & index coalescing
| Variable | Values | Default | Description |
|----------|--------|---------|-------------|
| `MEMORY_SQLITE_SYNCHRONOUS` | `FULL`, `NORMAL`, `OFF` | `NORMAL` | SQLite `synchronous` pragma. `NORMAL` is the canonical WAL pairing (~2–10× commit throughput; app-crash safe, power loss can lose the last commit). Set `FULL` for maximum durability. |
| `MEMORY_MAX_DECOMPRESSED_BYTES` | Integer > 0 | `268435456` (256 MB) | Decompression output cap (brotli/zlib) across `compressionUtil` and compression adapters — guards against decompression bombs. Exceeding throws a distinct error naming the limit. |
| `MEMORY_SQLITE_READ_POOL_SIZE` | Integer ≥ 1 | `4` | Read connection pool size for `SQLiteStorage` (`fullTextSearch` / `simpleSearch`). Set to `0` or `1` to route reads through the writer connection. |
| `MEMORY_INDEX_COALESCE_MS` | Integer ≥ 0 | `50` | TF-IDF event-sync coalescing window. Multiple writes to the same entity within the window collapse into a single index update. Set to `0` to disable coalescing (apply immediately). |
| `MEMORY_SQLITE_AUTO_INDEX` | `true`, `false`, `1` | `false` | **Deprecated, no effect** on query plans (DES-9). Constructing a `SQLiteStorage` with it set logs a warning. Full indexes cover the hot filters. Scheduled for removal in v5. |
| `MEMORY_CACHE_BUDGET_ENTRIES` | Integer ≥ 1 | unset (disabled) | Global entry budget for caches registered with `CachePressureCoordinator`. When the sum of `currentEntries()` across registered caches exceeds the budget, `evictIfOverBudget()` shrinks each cache proportionally to its current share (with a small per-cache floor). |

### JSONL backend layout (Phase 7 + Phase 8)
| Variable | Values | Default | Description |
|----------|--------|---------|-------------|
| `MEMORY_STORAGE_SEGMENT_COUNT` | Integer in `[2, 1024]` (strict decimal: rejects floats, exponents, hex, leading zeros, signs) | unset = single-file | Phase 7. When set to ≥ 2, `GraphStorage` routes reads/writes through `FileSegmentStorage` under `<storageDir>/segments/<id>.jsonl`. Entity-to-segment routing is `fnv1a32(name) % N`; relations live in the segment owning their `from` endpoint. `saveAll` uses a manifest sidecar (`segments/_manifest.json`) for crash-atomic multi-file commits. Read once at `GraphStorage` construction — restart the process to change. |
| `MEMORY_OBSERVATIONS_COLUMNAR` | `'true'` (strict literal match — `'1'` / `'yes'` / `'TRUE'` decline) | unset = inline | Phase 8. When `'true'`, `ManagerContext` instantiates a `JsonlColumnStore` at `<basename>-observations.jsonl` and wires it into `ObservationManager` as a shadow store. Every observation write (via `addObservations` / `deleteObservations` / `createEntities` / `updateEntity` / supersede / bulk import — caught uniformly via `GraphEventEmitter` subscription) mirrors to the column store. `ObservationManager.getObservationsFor(name)` prefers the column store with inline fallback. Inline `entity.observations` remains source of truth; column store is a read-side cache. Read once at first `observationManager` access — restart the process to change. |
| `MEMORY_TIERED_INDEX` | `'true'` (strict literal match) | unset = off | Phase 9. When `'true'`, `ctx.tieredPostingsIndex` exposes a 3-tier `ITieredIndex<unknown>` composer (`LRUHotTier` 10k entries → `DiskWarmTier` at `<basename>-tiered-warm.jsonl` 100k entries → `BrotliColdTier` at `<basename>-tiered-cold.jsonl.br`). Get-from-warm/cold auto-promotes; hot evictions cascade to warm; warm evictions cascade to cold. Per-key serialization via `Map<key, Promise>` chain prevents stale-write races on concurrent `put`/`get`. Tier stats roll up into `ctx.diagnostics().tieredIndexStats`. **`@internal` until a concrete index consumer wires up** — `OptimizedInvertedIndex`'s `Uint32Array` posting layout doesn't map cleanly onto `TieredIndex<V>`; integration is a follow-up. Read once at first access — restart the process to change. |
| `MEMORY_CACHE_COMPRESS` | `'true'` (strict literal match) | unset = off | Phase 10. When `'true'`, `ctx.compressedEntityCache` exposes a `CompressedMap<string, Entity>` (hot tier 1000 entries, Zlib adapter at level 6 — per task 77 benchmark recommendation for hot caches). Hot/cold tier with LRU demotion; cold entries are compressed in RAM. `get` on cold key decompresses + promotes. Compression failures (custom adapter throws, BigInt-in-JSON) throw rather than silently dropping the hot entry. Adapter errors identify which adapter rejected (helps multi-adapter callers distinguish "wrong adapter" from "truncated input"). **`@internal` until `GraphStorage.cache` is restructured to per-entity caching** — the current single-`KnowledgeGraph`-snapshot cache doesn't compose cleanly with `CompressedMap`. Read once at first access — restart the process to change. |
| `MEMORY_USE_MMAP` | `'true'` (strict literal match) | unset = off | Phase 11. When `'true'` AND file size > `MEMORY_MMAP_THRESHOLD_BYTES`, `GraphStorage.loadGraph` reads via `FsReadMmapBackend` + `streamLines` (range-based reads on a pinned `FileHandle`) instead of slurping the whole file via `fs.readFile`. Lowers peak memory at the cost of per-chunk syscall overhead — pays off at multi-GB JSONL files. **Segment-storage mode (`MEMORY_STORAGE_SEGMENT_COUNT >= 2`) short-circuits this** — segments win because they're already chunked. Native mmap binding (mmap-io) deferred pending dep approval; the portable `fs.read` backend ships as the default. Read on every `loadFromDisk` call (not cached), so operators can flip the env between explicit `clearCache()` cycles. |
| `MEMORY_MMAP_THRESHOLD_BYTES` | Integer (strict-decimal regex `^(0|[1-9][0-9]*)$`) | `104857600` (100 MB) | Phase 11. File-size threshold above which `MEMORY_USE_MMAP=true` actually activates. `'0'` means "always use mmap for non-empty files". Invalid inputs (floats, exponents, leading zeros, signs, whitespace) fall back to the default rather than throwing — graceful degradation for misconfigured deployments. |

### Agent Memory

Decay: `MEMORY_AUTO_DECAY` (false), `MEMORY_DECAY_HALF_LIFE_HOURS` (168), `MEMORY_DECAY_MIN_IMPORTANCE` (0.1), `MEMORY_DECAY_INTERVAL_MS` (3600000), `MEMORY_AUTO_FORGET` (false), `MEMORY_FORGET_THRESHOLD` (0.05)

Salience weights (all 0-1): `MEMORY_SALIENCE_IMPORTANCE_WEIGHT` (0.25), `MEMORY_SALIENCE_RECENCY_WEIGHT` (0.25), `MEMORY_SALIENCE_FREQUENCY_WEIGHT` (0.2), `MEMORY_SALIENCE_CONTEXT_WEIGHT` (0.2), `MEMORY_SALIENCE_NOVELTY_WEIGHT` (0.1), `MEMORY_SALIENCE_CONNECTIVITY_WEIGHT` (0 = disabled; normalized entity degree)

### Graph-connectivity signals (knowledge-graph-as-core convergence)
All default to 0 = off with behavior identical to before they existed. See `docs/architecture/KNOWLEDGE_GRAPH_CORE_FEASIBILITY.md`.

| Variable | Values | Default | Description |
|----------|--------|---------|-------------|
| `MEMORY_HYBRID_GRAPH_WEIGHT` | Number (0–1) | `0` | Weight of the `graph` channel (normalized PageRank via `GraphRankPrior`) in `HybridScorer`. When 0, the prior is never constructed. |
| `MEMORY_RANKED_GRAPH_BOOST` | Number ≥ 0 | `0` | `RankedSearch` post-scoring boost: `score × (1 + boost × normalizedPageRank)`. |
| `MEMORY_SALIENCE_CONNECTIVITY_WEIGHT` | Number (0–1) | `0` | Adds normalized entity degree to the salience weighted sum (other weights are not renormalized). |
| `MEMORY_DECAY_CONNECTIVITY_PROTECTION` | Number (0–1) | `0` | Legacy decay path only: well-connected entities decay slower (`effectiveDecayFactor = decayFactor + (1 − decayFactor) × protection × normalizedDegree`). Requires a degree snapshot (refreshed by batch decay ops or `refreshConnectivitySnapshot()`). |

Context window: `MEMORY_CONTEXT_MAX_TOKENS` (4000), `MEMORY_CONTEXT_TOKEN_MULTIPLIER` (1.3), `MEMORY_CONTEXT_RESERVE_BUFFER` (100), `MEMORY_CONTEXT_HYBRID_RANKING` (false)

Query logging: `MEMORY_QUERY_LOGGING` (false), `MEMORY_QUERY_LOG_FILE`, `MEMORY_QUERY_LOG_LEVEL` (info)

### Governance & Freshness (v1.6.0)
| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_GOVERNANCE_ENABLED` | `'true'` (strict literal match) | unset = manual-only | When `'true'`, `ManagerContext` wires `ctx.governanceManager`'s policy + audit log into `EntityManager` mutations (Sec1 enforcement chokepoint): denied ops throw `GovernanceError`, allowed ops append committed audit entries. Unset = `ctx.governanceManager` still usable manually via `withTransaction`, but plain `EntityManager` writes bypass governance (zero overhead). Read once at first `entityManager` access. |
| `MEMORY_AUDIT_LOG_FILE` | Path for audit JSONL | `<basename>-audit.jsonl` sidecar next to the storage file |
| `MEMORY_AMR_SECRET_PATTERNS_FILE` | Path to a JSON array of `{ id, source, flags? }` | unset = built-in patterns. Replaces the AMR secret-scan patterns. An unreadable or invalid file fails loudly; the built-in patterns are not used then. |
| `MEMORY_FRESHNESS_TTL_DEFAULT_HOURS` | Number | `168`. Listed by `memory diag` only; **not read** by `FreshnessManager` (its half-life is the `FreshnessManagerConfig` constructor option, default 168) |

### Search & observation-write toggles
| Variable | Values | Default | Description |
|----------|--------|---------|-------------|
| `MEMORY_FUZZY_BLOOM_PRESCREEN` | `'true'` (strict literal match) | unset = off | Enables `ctx.bloomPreScreener`, a Bloom-filter pre-screen for `FuzzySearch`. The filter is built lazily on the first fuzzy search and cleared on entity events, so the next fuzzy search rebuilds it. **Approximate: speed over recall.** The screener requires all query tokens to be present exactly, and `FuzzySearch` only falls back to a full scan when the candidate set is empty, so a typo query (e.g. `Alise`) can miss a fuzzy match (`Alice`) when another entity contains the literal token. |
| `MEMORY_AUTO_LINK` | `'true'` (strict literal match) | unset = off | Observation writes auto-link detected entity mentions into relations via `AutoLinker`. Takes effect only after `ctx.autoLinker` has been accessed once (lazy getter that wires `AutoLinker` into `ObservationManager`). A per-call `autoLink` option overrides it. |
| `MEMORY_OBSERVATION_DEDUP` | `'true'` (strict literal match) | unset = off | Enables observation de-duplication on writes using the default dedup options, unless the call passes an explicit `dedup` option. |
| `MEMORY_VALIDATE_ON_STORE` | `'true'` (strict literal match) | unset = off | Runs `MemoryValidator` before observation writes (when a validator provider is configured in code). |
| `MEMORY_INTERACTION_LOG_INLINE_BYTES` | Strict positive decimal integer | `16384` | `InteractionLog` inline content budget in bytes; larger content spills to a blob. Invalid values (`0`, `-5`, `abc`, `1e3`) fall back to the default. The `maxInlineBytes` option overrides it. |
| `MEMORY_LEARNING_LEAF_THRESHOLD` | Strict decimal integer ≥ 0 | `20` | `ctx.learningLoop` routing: runs with more tasks use the recursive learner (also when `split` is set and there is more than one task); also the child leaf threshold. Read on every `learn` / `start`; `opts.leafThreshold` overrides; invalid values fall back to the default. |

### Role Profiles & Advanced Agent Features (v1.7.0)
| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_AGENT_ROLE` | `researcher`, `planner`, `executor`, `reviewer`, `coordinator` | - | **Reserved; not read by `src/`.** Catalogued only. Use `getRoleProfile(role)` in code. Wiring is an owner decision (DESIGN_PASS_2026-11-04 §5 Q3). |
| `MEMORY_ENTROPY_FILTER_ENABLED` | `true`, `false` | `false` |
| `MEMORY_ENTROPY_THRESHOLD` | Number ≥ 0, in bits (Shannon entropy) | `1.5`. Used only when `MEMORY_ENTROPY_FILTER_ENABLED=true` (passed as `WorkingMemoryConfig.entropyFilter.minEntropy`) |
| `MEMORY_CONSOLIDATION_SCHEDULER_ENABLED` | `true`, `false` | `false`. Alias of `MEMORY_AUTO_CONSOLIDATION`: either name set to `true` enables `ctx.consolidationScheduler`; a `false` on one never overrides a `true` on the other. Read once at first `ctx.consolidationScheduler` access (on or off is cached); restart to change |
| `MEMORY_CONSOLIDATION_INTERVAL_MS` | Number | `3600000` |
| `MEMORY_COGNITIVE_LOAD_MAX` | Number (0–1) | `0.7`. Default `loadThreshold` of a standalone `CognitiveLoadAnalyzer` (code config wins); `ContextWindowManager` does not use the analyzer |
| `MEMORY_DEFAULT_VISIBILITY` | `private`, `team`, `org`, `shared`, `public` | `private`. An invalid value logs one warning per process and uses `private` |
| `MEMORY_AUTO_CONSOLIDATION` | `true`, `false` | `false`. Original name of `MEMORY_CONSOLIDATION_SCHEDULER_ENABLED` (same alias rule) |
| `MEMORY_LEARNING_CONCURRENCY` | Strict integer ≥ 1 | `4`. Child leaf-run concurrency in `createInProcessLearnHandler`; invalid values fall back to `4` |

Invalid numeric values for `MEMORY_ENTROPY_THRESHOLD` / `MEMORY_COGNITIVE_LOAD_MAX` log one warning per process (not one per component construction). `MEMORY_HEURISTIC_AUTO_EXTRACT` and `MEMORY_AUDIT_ATTRIBUTION_REQUIRED` are **not read**: heuristic extraction is the `HeuristicExtractionStage` constructor config and attribution is `CollaborationAuditEnforcer`'s `mode: 'strict' | 'lenient'` constructor option.

### Prospective Memory
Read by `ctx.prospectiveMemory` lazy getter on first access.

| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_PROSPECTIVE_DEFAULT_EXPIRY_HOURS` | Number | `168` |
| `MEMORY_PROSPECTIVE_MAX_PENDING_PER_SESSION` | Integer | `100` |

### Memory Engine (v1.11.0)
Read by `ctx.memoryEngine` lazy getter on first access. All ten knobs.

| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_ENGINE_JACCARD_THRESHOLD` | Number (0–1) | `0.72` |
| `MEMORY_ENGINE_PREFIX_OVERLAP` | Number (0–1) | `0.5` |
| `MEMORY_ENGINE_DEDUP_SCAN_WINDOW` | Integer (recent-turns to scan) | `200` |
| `MEMORY_ENGINE_MAX_TURNS_PER_SESSION` | Integer | `1000` |
| `MEMORY_ENGINE_SEMANTIC_DEDUP` | `true`, `false` | `false` |
| `MEMORY_ENGINE_SEMANTIC_THRESHOLD` | Number (0–1) | `0.92` |
| `MEMORY_ENGINE_RECENT_TURNS` | Integer (turns for importance overlap) | `10` |
| `MEMORY_ENGINE_LENGTH_WEIGHT` | Number (0–1) | `0.3` |
| `MEMORY_ENGINE_KEYWORD_WEIGHT` | Number (0–1) | `0.4` |
| `MEMORY_ENGINE_OVERLAP_WEIGHT` | Number (0–1) | `0.3` |

### PRD Decay Extensions (v1.12.0 — Phase β.5/β.6)
Powers `DecayEngine.calculatePrdEffectiveImportance` and is read by `IMemoryBackend.get_weighted` filter.

| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_PRD_DECAY_RATE` | Number (1/seconds) | auto-derived from `MEMORY_DECAY_HALF_LIFE_HOURS` via `ln(2) / (halfLifeHours × 3600)` |
| `MEMORY_PRD_FRESHNESS_COEFFICIENT` | Number (1/seconds) | `0.01` |
| `MEMORY_PRD_RELEVANCE_WEIGHT` | Number (0–1) | `0.35` |
| `MEMORY_PRD_MIN_IMPORTANCE_THRESHOLD` | Number | `0.1` |

Distinct from the legacy `MEMORY_DECAY_*` set: those drive `DecayEngine.calculateEffectiveImportance` (memoryjs scale `[0, 10]`), while `MEMORY_PRD_*` drive the parallel `calculatePrdEffectiveImportance` (PRD scale, auto-translates `[0, 10]` → `[1.0, 3.0]`). Both formulas coexist; existing callers (`DecayScheduler`, `SearchManager`, `SemanticForget`) keep using the legacy method.

**Important cross-link:** `MEMORY_DECAY_HALF_LIFE_HOURS` *does* feed PRD scoring — when `MEMORY_PRD_DECAY_RATE` is unset, the PRD `decayRate` is auto-derived from the half-life. Set `MEMORY_PRD_DECAY_RATE` explicitly to decouple.

### Memory Backend selector (v1.12.0 — Phase β.4)
| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_BACKEND` | `sqlite`, `in-memory` (aliases: `inmemory`, `memory`) | `sqlite` |

Read by `ctx.memoryBackend` lazy getter. `sqlite` wraps `MemoryEngine` (which transparently spans JSONL + actual SQLite per `MEMORY_STORAGE_TYPE`). `in-memory` is ephemeral; suitable for tests and short-lived processes. Phase γ adds `postgres` and `vector` choices.

## API Stability Tiers

Stability tags sit in each source file's `@module` JSDoc header. The contract:

| Tag | Meaning | SemVer behaviour |
|-----|---------|------------------|
| `@public` | Stable surface — adopters should rely on the signatures and types | Breaking changes require a major-version bump |
| `@experimental` | Functional but the contract may evolve based on real-world feedback | Minor changes possible in a minor-version bump; document each change in CHANGELOG |
| `@internal` | Implementation detail — do not import from outside the project | May change at any time without notice |

**Current policy** (the tag inside each file's `@module` JSDoc block, 400 files; count only that block, because some files also carry method-level tags):
- **Untagged** (237 files, the pre-Phase-0 surface and the newer untagged modules): implicitly `@public` and follow the project's SemVer contract. A full per-symbol tiering of those is deliberately deferred to a v2.0.0 cut.
- **`@experimental`** (129 files): the Recursa and agent-subsystem modules, for example every module under `src/agent/{bootstrap,evaluation,harness,knowledge,reconstruction,skills}/`, most of `src/agent/learning/`, `src/agent/procedural/graph/`, and the `src/adapters/Recursa*` and `src/adapters/AmrToolAdapter.ts` tool surfaces. Functional but the contract may still change; document each change in CHANGELOG.
- **`@internal`** (34 files): helpers not re-exported from any barrel, for example `src/agent/learning/{LeafRound,RevisionReconcile,RevisionGeneralize,observationChunks,revisionMergeShared}.ts`. Do not import them from outside the project. A module that a barrel re-exports should be `@experimental` or `@public`, not `@internal`. Barrel-exported modules outside `src/agent` that still carry `@internal` (for example `src/core/sqlite-register.ts`, re-exported by `src/core/index.ts` because the guides import `SQLiteStorage` from the root) are pending retagging and should be treated as `@experimental` until then.
- Method-level `@internal` tags on private helpers are unrelated to module tiers and stay as they are.

The Phase 0-4 tagged list (13 entries, the original tagged set) is historical; the counts above are the current source of truth.

## Documentation

```
docs/
├── architecture/   # Design patterns, component interactions, data flow
│   └── AGENT_MEMORY.md  # Agent memory system design (short/long-term)
├── guides/         # Usage guides (API reference, configuration, recipes)
├── roadmap/        # Future development roadmap
└── development/    # Contributing, debugging, architecture decisions
```

Key documents:
- `docs/architecture/AGENT_MEMORY.md` - Comprehensive agent memory system design
- `docs/architecture/DEPENDENCY_GRAPH.md` - Auto-generated module dependency documentation
- `docs/roadmap/ROADMAP.md` - Feature roadmap with implementation details
- `docs/guides/IMPLEMENTATION_GUIDE.md` - Detailed implementation patterns

## Tools

Located in `tools/` directory:

| Tool | Purpose |
|------|---------|
| `create-dependency-graph` | Generates DEPENDENCY_GRAPH.md with module dependencies, exports, and Mermaid diagrams |
| `chunking-for-files` | Splits large files (markdown, JSON, TypeScript) into editable chunks, then merges back |
| `migrate-from-jsonl-to-sqlite` | Migrates existing JSONL storage to SQLite backend |
| `compress-for-context` | Compresses graph data for LLM context windows |
| `observations-to-columns` | Migration: bulk-extracts observations into a column sidecar for `JsonlColumnStore` (run `node tools/observations-to-columns/observations-to-columns.ts`) |
| `segment-jsonl` | Converts between a single-file JSONL graph and the N-segment layout used by `FileSegmentStorage` (run `node tools/segment-jsonl/segment-jsonl.ts`) |
| `plan-doc-audit` | Static check that plan-doc task symbols exist in the codebase (run `bun run audit:plans`). Dry-run exits 0 and only reports; `--apply` ticks flip-eligible boxes; `--strict` exits 1 when flip-eligible items remain (`bunx tsx tools/plan-doc-audit/audit.ts --strict`) |

Only the four tools with a `package.json` (`chunking-for-files`, `compress-for-context`, `create-dependency-graph`, `migrate-from-jsonl-to-sqlite`) take part in `bun run tools:install` / `tools:build`. The three newer tools have no package of their own and run directly.

## Claude Code Automations

- **SessionStart hook** (`.claude/settings.json` → `.claude/hooks/session-start.sh`): on Claude Code on the web only (`CLAUDE_CODE_REMOTE=true`), installs the Bun version pinned in `package.json` `packageManager` via `npm install -g bun@<version>` (the web container ships an older Bun that cannot parse `bun.lock`, and the bun.sh installer is blocked by the sandbox proxy), prepends its bin dir to `PATH` through `CLAUDE_ENV_FILE`, then runs `bun install --frozen-lockfile`. Synchronous and idempotent. Local sessions exit immediately.
- **Hooks** (`.claude/settings.local.json`, untracked): PostToolUse auto-typecheck on Edit/Write, PreToolUse blocks .env/.db edits
- **Agents** (`.claude/agents/`): `test-runner.md` (maps changed files to test dirs), `security-reviewer.md` (OWASP-based review)
- **Commands** (`.claude/commands/`): COMMIT, DEPS, CHUNK, SEARCH, MEMORY, RELEASE

## Gotchas

- **Security review iteration**: Run `.claude/agents/security-reviewer.md` iteratively after fixes — fixes can introduce regressions (e.g., destructive sanitization, unvalidated derived paths).
- **XML import sanitization**: Decode XML entities (`&amp;` -> `&`), never strip characters — stripping corrupts data like "AT&T", "O'Brien".
- **FTS5/LIKE input sanitization**: FTS5 queries must strip `:{}()"^~*` and boolean keywords. LIKE queries must escape `\%_` with `ESCAPE '\'`.
- **Path confinement**: When validating derived paths (e.g., appending `.meta.json`), re-validate independently — the derived path may escape the confined directory. `SkillPublisher` (`publish` / `importSkills`) confines every `dir` to its `root` (default `process.cwd()`; `ctx.skillPublisher` takes `ManagerContextOptions.skillPublishRoot`, IOManager uses the storage dir) after `path.resolve` and after `realpath` of the deepest existing ancestor, and refuses `..`, the root itself, symlink escapes and `/proc` / `/sys` / `/dev` with a `ValidationError` (`errors[0]` = `dir:<reason>`). A learning-loop `publishDir` outside that root makes the post-merge publish fail (recorded as a `publish-failed` note). The Recursa skills tools require `deps.publishDir` and accept only a relative `dir` below it.
- **Windows atomic writes**: `fs.rename()` can fail with EPERM in temp directories due to Dropbox/antivirus file locking. `durableWriteFile` retries EPERM/EBUSY/EACCES renames with a short backoff, then throws `DurableReplaceError`. It never rewrites the live target in place; the synced tmp stays next to the target. JSONL storage is single-process: `graphMutex` cannot coordinate a second process.
- **Windows + Dropbox + git**: This repo is synced via Dropbox which can corrupt git objects (e.g., `fatal: bad object HEAD`). If git commands fail, try `git fsck` and `git reflog` to recover.
- **SQLite needs Node >= 22.16.0**: the backend uses the built-in `node:sqlite`, and FTS5 arrived there in 22.16.0. On 22.13–22.15 the module loads and `CREATE VIRTUAL TABLE … USING fts5` then fails with `no such module: fts5`; `SQLiteStorage` replaces that message with the version floor. There is no native addon to rebuild, so `NODE_MODULE_VERSION` mismatches cannot happen.
- **Worker-thread tests need a TypeScript loader**: `tests/unit/utils/helpers/tsWorkerLoader.mjs` (Node's `--experimental-strip-types` plus a `.js`→`.ts` resolve hook). `--import tsx` alone cannot register hooks in a worker thread below Node 22.22.3, which the `22.16` CI leg runs.
- **Worker pool path resolution**: Workers are loaded dynamically from `dist/workers/`. If you only run `bun run build` (tsup), workers are built. But `bun run build:tsc` (bare tsc) does NOT build workers - use tsup.
- **`bun.lock` is authoritative** (committed to git): development and CI use `bun install` / `bun install --frozen-lockfile`. There is no root `package-lock.json`. Dependabot still watches the npm ecosystem (it cannot parse Bun lockfileVersion 2) and only edits `package.json` ranges — regenerate `bun.lock` with `bun install` after Dependabot bumps. Tool packages under `tools/*/` keep their own `package-lock.json` files.
- **Cache TTL boundary**: `SearchCache` uses `>=` for expiration checks. Using `>` causes TTL=0 entries to persist when accessed within the same millisecond (flaky on Windows due to timer resolution).
- **Performance benchmark flakiness**: Overhead thresholds in `tests/performance/task-scheduler-benchmarks.test.ts` may need widening on Windows/Dropbox due to timing variance from file locking. The unskipped benchmarks in `tests/performance/embedding-benchmarks.test.ts` and `tests/performance/foundation-benchmarks.test.ts` (un-skipped 2026-04-25 after the "codebase split" event was confirmed complete) carry generous thresholds for the same reason. Benchmarks run via `bun run bench`; gated from default `bun run test` by `SKIP_BENCHMARKS=true` env-var support inside individual tests.
- **Search API return types**: `autoSearch()` returns `{ results: SearchResult[], selectedMethod, selectionReason }`. `booleanSearch()`/`fuzzySearch()` return `KnowledgeGraph` (not `SearchResult[]`) — callers must wrap with scores.
