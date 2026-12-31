[MemoryJS Reference](../../index.md) / types

# types

<!-- BEGIN GENERATED (api-docs-gen) -->

290 public exports in category **types**.

| Export | Kind | Description |
| --- | --- | --- |
| [`AccessContext`](AccessContext.md) | interface | Context provided when recording a memory access. Used to track how and why a memory was retrieved. |
| [`AccessContextBuilder`](AccessContextBuilder.md) | class | Builder for constructing AccessContext objects. |
| [`AccessPattern`](AccessPattern.md) | type | Classification of memory access frequency. Used for decay calculations and retrieval ranking. |
| [`AdaptiveReductionResult`](AdaptiveReductionResult.md) | interface | Result of an adaptive reduction operation that removes high-load memories. |
| [`AgentEntity`](AgentEntity.md) | interface | Extended entity interface for agent memory systems. |
| [`AgentObservation`](AgentObservation.md) | interface | Extended observation with confidence, temporal validity, and provenance. |
| [`AgentRole`](AgentRole.md) | type | Role identifier for built-in agent profiles. |
| [`ArchiveResultExtended`](ArchiveResultExtended.md) | interface | Extended archive result with compression information. |
| [`ArtifactEntity`](ArtifactEntity.md) | interface | An entity that represents a discrete agent artifact. |
| [`ArtifactFilter`](ArtifactFilter.md) | interface | Filter options for listing artifacts. |
| [`ArtifactType`](ArtifactType.md) | type | Discriminated union of supported artifact categories. |
| [`AutoSearchResult`](AutoSearchResult.md) | interface | Phase 10 Sprint 4: Result of automatic search method selection. |
| [`BackupInfoExtended`](BackupInfoExtended.md) | interface | Extended backup info with compression details. |
| [`BackupMetadataExtended`](BackupMetadataExtended.md) | interface | Extended backup metadata with compression information. |
| [`BackupOptions`](BackupOptions.md) | interface | Options for backup creation. |
| [`BackupResult`](BackupResult.md) | interface | Result of a backup creation operation. |
| [`BatchOperation`](BatchOperation.md) | type | Phase 10 Sprint 1: A single operation in a batch transaction. |
| [`BatchOperationType`](BatchOperationType.md) | type | Phase 10 Sprint 1: Types of operations supported in a batch transaction. |
| [`BatchOptions`](BatchOptions.md) | interface | Phase 10 Sprint 1: Options for batch transaction execution. |
| [`BatchResult`](BatchResult.md) | interface | Phase 10 Sprint 1: Result of executing a batch transaction. |
| [`BidirectionalRelation`](BidirectionalRelation.md) | interface | A bidirectional relation (symmetric: A->B implies B->A). Use for symmetric relationships like "married_to", "sibling_of". |
| [`BooleanCacheEntry`](BooleanCacheEntry.md) | interface | Phase 4 Sprint 4: Cache entry for Boolean search results. |
| [`BooleanOpNode`](BooleanOpNode.md) | interface | A boolean operator node in the query parser. Note: Different from BooleanQueryNode in types.ts which is for AST representation. |
| [`BooleanQueryNode`](BooleanQueryNode.md) | type | Abstract Syntax Tree node types for boolean search queries. |
| [`CacheCompressionStats`](CacheCompressionStats.md) | interface | Cache compression statistics. |
| [`CentralityResult`](CentralityResult.md) | interface | Phase 4 Sprint 8: Result of centrality analysis. |
| [`CognitiveLoadMetrics`](CognitiveLoadMetrics.md) | interface | Metrics measuring cognitive load of a set of agent memories. |
| [`ConflictInfo`](ConflictInfo.md) | interface | Information about a detected memory conflict. |
| [`ConflictStrategy`](ConflictStrategy.md) | type | Strategy for resolving conflicts between memories from different agents. - most_recent: Use the memory with most recent lastModified - highe |
| [`ConnectedComponentsResult`](ConnectedComponentsResult.md) | interface | Phase 4 Sprint 8: Result of connected components analysis. |
| [`ConsolidateOptions`](ConsolidateOptions.md) | interface | Options for memory consolidation operations. |
| [`ConsolidationAction`](ConsolidationAction.md) | type | Actions for consolidation rules. |
| [`ConsolidationResult`](ConsolidationResult.md) | interface | Result of a consolidation operation. |
| [`ConsolidationRule`](ConsolidationRule.md) | interface | Rule for automatic consolidation. |
| [`ConsolidationTrigger`](ConsolidationTrigger.md) | type | Trigger types for consolidation rules. |
| [`ContentLayer`](ContentLayer.md) | type | Multi-granular memory layers (paper §3.2). |
| [`ContentNode`](ContentNode.md) | interface | A memory content node — an episode, a semantic fact, or a topic abstraction. |
| [`ContextPackage`](ContextPackage.md) | interface | Result of context window memory retrieval. |
| [`ContextProfile`](ContextProfile.md) | type | Named context profiles that tune retrieval strategy based on task type. |
| [`ContextRetrievalOptions`](ContextRetrievalOptions.md) | interface | Options for retrieving memories within a token budget. |
| [`ContextWindowManagerConfig`](ContextWindowManagerConfig.md) | interface | Configuration for the context window manager. |
| [`ConversationDistillationResult`](ConversationDistillationResult.md) | interface | Result of running the LLM distillation pipeline over a dialogue. |
| [`CoverageEntity`](CoverageEntity.md) | interface | Entity wrapper for a {@link CoverageRecord}. `name` follows `coverage-<region-slug>`. |
| [`CoverageRecord`](CoverageRecord.md) | interface | Recorded coverage status of a region of the corpus. |
| [`CreateArtifactOptions`](CreateArtifactOptions.md) | interface | Options for creating a new artifact. |
| [`createDetailedProgressReporter`](createDetailedProgressReporter.md) | function | Create a detailed progress reporter with automatic throttling. Returns an object with report/complete/cancel methods. (Note: utils/operation |
| [`createProgressInfo`](createProgressInfo.md) | function | Helper to create progress info. |
| [`createThrottledProgress`](createThrottledProgress.md) | function | Throttle progress callbacks to avoid overwhelming consumers. |
| [`Criterion`](Criterion.md) | interface | One rubric criterion of a task. |
| [`CriterionResult`](CriterionResult.md) | interface | Pass/fail outcome for one criterion of a task. |
| [`CTCGraphSnapshot`](CTCGraphSnapshot.md) | interface | Serialisable snapshot of a {@link CueTagContentGraph }. |
| [`CTCTriple`](CTCTriple.md) | interface | A `(cue, tag, content)` association — one edge of the relation set `R`. |
| [`CueNode`](CueNode.md) | interface | A fine-grained retrieval cue (entity, attribute, or salient descriptor). |
| [`DecayOptions`](DecayOptions.md) | interface | Options for decay operations. |
| [`DecayResult`](DecayResult.md) | interface | Result of batch decay operation. |
| [`DeduplicationOptions`](DeduplicationOptions.md) | interface | Options for observation deduplication at write time. |
| [`Diagnosis`](Diagnosis.md) | interface | Diagnosis of one failed task. |
| [`DiagnosisKind`](DiagnosisKind.md) | type | Classification of why a task failed. |
| [`DialogueTurn`](DialogueTurn.md) | interface | Raw dialogue input accepted by the distiller. |
| [`DistilledLesson`](DistilledLesson.md) | interface | A lesson distilled from a failure session's causal chain. |
| [`DistilledSentence`](DistilledSentence.md) | interface | A single processed/rewritten dialogue sentence produced by distillation. |
| [`DocumentVector`](DocumentVector.md) | interface | Document vector for TF-IDF index. |
| [`DuplicatePair`](DuplicatePair.md) | interface | Result of duplicate detection. |
| [`EmbeddingConfig`](EmbeddingConfig.md) | interface | Phase 4 Sprint 10: Configuration for embedding services. |
| [`EmbeddingMode`](EmbeddingMode.md) | type | Phase 12 Sprint 5: Embedding mode for query-optimized encoding. |
| [`EmbeddingService`](EmbeddingService.md) | interface | Phase 4 Sprint 10: Embedding service interface for vector embeddings. |
| [`Entity`](Entity.md) | interface | A knowledge-graph node: a uniquely named item with a type and observations. |
| [`ENTITY_STATUS_TRANSITIONS`](ENTITY_STATUS_TRANSITIONS.md) | const | Allowed status transitions. Each entry is `[from, to]`. Used by both the runtime guard in `EntityStateMachine` and any caller that needs to  |
| [`EntityCreatedEvent`](EntityCreatedEvent.md) | interface | Phase 10 Sprint 2: Event emitted when an entity is created. |
| [`EntityDeletedEvent`](EntityDeletedEvent.md) | interface | Phase 10 Sprint 2: Event emitted when an entity is deleted. |
| [`EntityRenamedEvent`](EntityRenamedEvent.md) | interface | Event emitted when an entity is renamed via `renameEntity`. |
| [`EntityStatus`](EntityStatus.md) | type | Lifecycle state for an `Entity`. See `EntityStateMachine` for transitions. |
| [`EntityUpdatedEvent`](EntityUpdatedEvent.md) | interface | Phase 10 Sprint 2: Event emitted when an entity is updated. |
| [`EpisodicMemoryEntity`](EpisodicMemoryEntity.md) | type | Utility type for episodic memory entities. |
| [`err`](err.md) | function | Construct a failure `Result`. |
| [`EvalMetrics`](EvalMetrics.md) | interface | Aggregate evaluation metrics over a set of tasks. |
| [`EventQueryFilter`](EventQueryFilter.md) | interface | Filter for `EventManager.queryEvents()`. All criteria are ANDed. |
| [`EventRecord`](EventRecord.md) | interface | Decoded view of a reified event — the hub entity plus its role-typed relation endpoints joined into one record. |
| [`EventTimeInput`](EventTimeInput.md) | type | Accepted forms for a point in time: ISO 8601 string or `Date`. |
| [`EventTimeRange`](EventTimeRange.md) | interface | Inclusive time range filter. Either bound may be omitted for an open-ended range. Events are matched on `occurredAt` when present, falling b |
| [`EvidenceLayer`](EvidenceLayer.md) | type | Search layer through which an evidence-path anchor matched the query. |
| [`EvidencePath`](EvidencePath.md) | interface | A traceable graph path from a query-matched anchor entity to a result entity — the "why" behind a search hit (R2). |
| [`EvidencePathOptions`](EvidencePathOptions.md) | interface | Caps for evidence-path construction. |
| [`EvidencePathRelation`](EvidencePathRelation.md) | interface | A single relation hop inside an evidence path. |
| [`ExcludedEntity`](ExcludedEntity.md) | interface | Entity excluded from context package with reason. |
| [`ExplainedSearchResult`](ExplainedSearchResult.md) | interface | Search result with explanation attached. |
| [`ExportFilter`](ExportFilter.md) | interface | Export filter criteria for filtering graph exports by date, type, or tags. |
| [`ExportOptions`](ExportOptions.md) | interface | Options for export operations with optional compression. |
| [`ExportResult`](ExportResult.md) | interface | Result of an export operation with compression metadata. |
| [`ExtractedEntity`](ExtractedEntity.md) | interface | An extracted entity from query analysis. |
| [`Feedback`](Feedback.md) | interface | Judged feedback for one task. |
| [`FieldNode`](FieldNode.md) | interface | A field-specific search node. |
| [`ForgetOptions`](ForgetOptions.md) | interface | Options for forgetting weak memories. |
| [`ForgetResult`](ForgetResult.md) | interface | Result of forget operation. |
| [`FuzzyCacheKey`](FuzzyCacheKey.md) | interface | Phase 4 Sprint 3: Cache key for fuzzy search results. |
| [`GraphCompressionResult`](GraphCompressionResult.md) | interface | Result summary from graph compression operations. |
| [`GraphEvent`](GraphEvent.md) | type | Phase 10 Sprint 2: Union type of all possible graph events. |
| [`GraphEventBase`](GraphEventBase.md) | interface | Phase 10 Sprint 2: Base interface for all graph events. |
| [`GraphEventListener`](GraphEventListener.md) | type | Phase 10 Sprint 2: Listener function type for graph events. |
| [`GraphEventMap`](GraphEventMap.md) | interface | Phase 10 Sprint 2: Map of event types to their corresponding event interfaces. |
| [`GraphEventType`](GraphEventType.md) | type | Phase 10 Sprint 2: Types of graph events that can be emitted. |
| [`GraphLoadedEvent`](GraphLoadedEvent.md) | interface | Phase 10 Sprint 2: Event emitted when the graph is loaded from storage. |
| [`GraphSavedEvent`](GraphSavedEvent.md) | interface | Phase 10 Sprint 2: Event emitted when the entire graph is saved. |
| [`GraphStats`](GraphStats.md) | interface | Comprehensive statistics about the knowledge graph. |
| [`GroupMembership`](GroupMembership.md) | interface | Group membership for an agent, used by VisibilityResolver for org/team access control. |
| [`HybridSearchOptions`](HybridSearchOptions.md) | interface | Options for hybrid search combining multiple signals. |
| [`HybridSearchResult`](HybridSearchResult.md) | interface | Result from hybrid search with per-layer scores. |
| [`IGraphEventEmitter`](IGraphEventEmitter.md) | interface | Structural contract of the graph event emitter (S10 — types-layer leaf). |
| [`IGraphStorage`](IGraphStorage.md) | interface | Interface for graph storage implementations. |
| [`ImportResult`](ImportResult.md) | interface | Result summary from importing a knowledge graph. |
| [`InstructionSection`](InstructionSection.md) | interface | One heading-addressed section of an instruction set. |
| [`InstructionSetEntity`](InstructionSetEntity.md) | interface | Entity wrapper for an {@link InstructionSetRecord}. |
| [`InstructionSetRecord`](InstructionSetRecord.md) | interface | Editable, versioned, source-linked instructions for a role. |
| [`InstructionSetRole`](InstructionSetRole.md) | type | Role an instruction set applies to. |
| [`isAgentEntity`](isAgentEntity.md) | function | Type guard to check if an entity is an AgentEntity. |
| [`isArtifactEntity`](isArtifactEntity.md) | function | Type guard to check if an entity is an ArtifactEntity. |
| [`isCoverageEntity`](isCoverageEntity.md) | function | Type guard for coverage entities (`coverageRecord`). |
| [`isEpisodicMemory`](isEpisodicMemory.md) | function | Type guard to check if an entity is episodic memory. |
| [`isErr`](isErr.md) | function | Type guard: narrows a `Result` to its failure variant. |
| [`isInstructionSetEntity`](isInstructionSetEntity.md) | function | Type guard for instruction-set entities (`instructionSetRecord`). |
| [`isKnowledgeRevisionEntity`](isKnowledgeRevisionEntity.md) | function | Type guard for knowledge-revision entities (`knowledgeRevisionRecord`). |
| [`isKnowledgeSnapshotEntity`](isKnowledgeSnapshotEntity.md) | function | Type guard for knowledge-snapshot entities (`knowledgeSnapshotRecord`). |
| [`isLearningTraceEntity`](isLearningTraceEntity.md) | function | Type guard for learning-trace entities (`learningTraceRecord`). |
| [`isNavigationNodeEntity`](isNavigationNodeEntity.md) | function | Type guard for navigation-node entities (`navigationNodeRecord`). |
| [`isOk`](isOk.md) | function | Type guard: narrows a `Result` to its success variant. |
| [`isProceduralMemory`](isProceduralMemory.md) | function | Type guard to check if an entity is procedural memory. |
| [`isProfileEntity`](isProfileEntity.md) | function | Type guard to check if an entity is a ProfileEntity. |
| [`isSemanticMemory`](isSemanticMemory.md) | function | Type guard to check if an entity is semantic memory. |
| [`isSessionEntity`](isSessionEntity.md) | function | Type guard to check if an entity is a SessionEntity. |
| [`isSkillEntity`](isSkillEntity.md) | function | Type guard for skill entities (`skillRecord`). |
| [`isTaskEntity`](isTaskEntity.md) | function | Type guard for task entities (`taskRecord`). |
| [`isWorkingMemory`](isWorkingMemory.md) | function | Type guard to check if an entity is working memory. |
| [`IVectorStore`](IVectorStore.md) | interface | Phase 4 Sprint 11: Vector store interface for embedding storage and retrieval. |
| [`KnowledgeGraph`](KnowledgeGraph.md) | interface | Represents the complete knowledge graph structure. |
| [`KnowledgeRevisionEntity`](KnowledgeRevisionEntity.md) | interface | Entity wrapper for a {@link KnowledgeRevisionRecord}. |
| [`KnowledgeRevisionRecord`](KnowledgeRevisionRecord.md) | interface | A proposed, validated batch of edits to the knowledge repository. |
| [`KnowledgeSnapshotEntity`](KnowledgeSnapshotEntity.md) | interface | Entity wrapper for a {@link KnowledgeSnapshotRecord}. |
| [`KnowledgeSnapshotRecord`](KnowledgeSnapshotRecord.md) | interface | Full-payload snapshot of the knowledge repository `K`. `digest` is a SHA-256 over the canonical JSON of `instructionSets` and `skills`. |
| [`LeafPhase`](LeafPhase.md) | type | Phase of the leaf learner state machine. |
| [`LeafState`](LeafState.md) | interface | Persisted state of a leaf learner, stored on its learning trace. |
| [`LearningBudget`](LearningBudget.md) | interface | Resource limits for a learning run. |
| [`LearningReport`](LearningReport.md) | interface | Snapshot of learning waste, signal, cost and time (spec RS-23). |
| [`LearningTraceAction`](LearningTraceAction.md) | interface | One action recorded on a learning trace. |
| [`LearningTraceEntity`](LearningTraceEntity.md) | interface | Entity wrapper for a {@link LearningTraceRecord}. |
| [`LearningTraceRecord`](LearningTraceRecord.md) | interface | Persisted learning trace node. Solver output is referenced by address, never copied. |
| [`LearnOptions`](LearnOptions.md) | interface | Options accepted by a learning run. |
| [`LearnResult`](LearnResult.md) | interface | Summary returned by a completed learning run. |
| [`LearnStopReason`](LearnStopReason.md) | type | Reason a learning run stopped. |
| [`LogLevel`](LogLevel.md) | type | Log level for query logging. |
| [`LongRunningOperationOptions`](LongRunningOperationOptions.md) | interface | Phase 9B: Options for long-running operations supporting progress and cancellation. |
| [`LowercaseData`](LowercaseData.md) | interface | Pre-computed lowercase data for search optimization. Avoids repeated toLowerCase() calls during search operations. |
| [`mapOk`](mapOk.md) | function | Map the success value with `fn`, passing failures through unchanged. |
| [`MatchedTerm`](MatchedTerm.md) | interface | Information about a matched term. |
| [`MEMORY_TYPES`](MEMORY_TYPES.md) | const | Single source of truth for the set of memory-type slots. `MemoryType` is derived from this tuple, and runtime guards (`isAgentEntity`) check |
| [`MemoryAcquisitionMethod`](MemoryAcquisitionMethod.md) | type | How a memory was acquired. - observed: Directly perceived/received - inferred: Derived through reasoning - told: Communicated by another age |
| [`MemoryMergeStrategy`](MemoryMergeStrategy.md) | type | Strategy for merging duplicate memories. - newest: Keep the most recently modified entity - strongest: Keep entity with highest confidence * |
| [`MemorySource`](MemorySource.md) | interface | Provenance tracking for memory origin. |
| [`MemoryType`](MemoryType.md) | type | Kind of agent memory. The values come from `MEMORY_TYPES`. |
| [`MemoryVisibility`](MemoryVisibility.md) | type | Memory visibility for multi-agent scenarios. - private: Only owning agent can access - team: Agents in the same team can access - org: Agent |
| [`MergeResult`](MergeResult.md) | interface | Result of a memory merge operation. |
| [`NavigationNodeEntity`](NavigationNodeEntity.md) | interface | Entity wrapper for a {@link NavigationNodeRecord}. |
| [`NavigationNodeRecord`](NavigationNodeRecord.md) | interface | A node of the corpus navigation tree (leaf = one source, higher levels = summaries). |
| [`ObservationAddedEvent`](ObservationAddedEvent.md) | interface | Phase 10 Sprint 2: Event emitted when observations are added to an entity. |
| [`ObservationDeletedEvent`](ObservationDeletedEvent.md) | interface | Phase 10 Sprint 2: Event emitted when observations are deleted from an entity. |
| [`ObservationSource`](ObservationSource.md) | interface | Source tracking for observation provenance. |
| [`ok`](ok.md) | function | Construct a success `Result`. |
| [`OperationResult`](OperationResult.md) | interface | Result of a single operation within a batch transaction. |
| [`PaginatedCacheEntry`](PaginatedCacheEntry.md) | interface | Phase 4 Sprint 5: Cache entry for paginated search results. |
| [`PathResult`](PathResult.md) | interface | Phase 4 Sprint 7: Result of a path finding operation. |
| [`PatternResult`](PatternResult.md) | interface | Result of pattern detection in observations. |
| [`PersonalFact`](PersonalFact.md) | interface | A person-anchored semantic fact extracted during distillation. |
| [`PG_BUILT_IN_RELATIONS`](PG_BUILT_IN_RELATIONS.md) | const | Built-in relation labels: LEADS_TO, TRIGGERS, PROVIDES_INPUT_FOR, CONVERGES_TO. |
| [`PGBuiltInRelation`](PGBuiltInRelation.md) | type | Paper-attested initial relation vocabulary. |
| [`PGConstructionMode`](PGConstructionMode.md) | type | Construction strategy for a graph. `fixed_expert` uses an expert graph without refinement. |
| [`PGCyclePolicy`](PGCyclePolicy.md) | type | Action to take when a graph contains a cycle: keep it, repair it, or reject the graph. |
| [`PGDiagnostic`](PGDiagnostic.md) | interface | One validation finding, with its severity, code and the graph element it refers to. |
| [`PGEdge`](PGEdge.md) | interface | A directed, labelled edge between two procedural graph nodes. |
| [`PGEditSet`](PGEditSet.md) | interface | Paper's four edit arrays (PG-06). |
| [`PGEvaluationReport`](PGEvaluationReport.md) | interface | Scores of one graph revision across a task set. |
| [`PGGuidanceMode`](PGGuidanceMode.md) | type | Guidance source: generated by a provider, taken from edge attributes, or turned off. |
| [`PGGuidanceResult`](PGGuidanceResult.md) | type | Result of a guidance request. |
| [`PGHead`](PGHead.md) | interface | The current accepted revision of a graph, with its digest and validation score. |
| [`PGLocalization`](PGLocalization.md) | interface | Result of locating the current step in the graph, with the neighbouring edges per hop. |
| [`PGNode`](PGNode.md) | interface | A node in a procedural graph: one action, skill, reasoning step or state. |
| [`PGNodeType`](PGNodeType.md) | type | Node kinds: ACTION is paper-attested; SKILL/REASONING/STATE are MemoryJS labels. |
| [`PGRefinementMode`](PGRefinementMode.md) | type | Refinement strategy: start from a static or an empty graph, and refine one time or incrementally. |
| [`PGRejectionRecord`](PGRejectionRecord.md) | interface | A record of a rejected edit proposal, with the reason and the diagnostics. |
| [`PGRoundRecord`](PGRoundRecord.md) | interface | The outcome of one refinement round: the retained and candidate revisions and their scores. |
| [`PGSnapshot`](PGSnapshot.md) | interface | An immutable revision of a procedural graph, with its nodes, edges and validation settings. |
| [`PGTask`](PGTask.md) | interface | A task that evaluation runs against a graph revision. |
| [`PGTraceStep`](PGTraceStep.md) | interface | One step of an agent trajectory: the action, the matched node and the observation. |
| [`PGTrajectory`](PGTrajectory.md) | interface | The recorded steps and score of one task run against one graph revision. |
| [`PGValidationReport`](PGValidationReport.md) | interface | Result of graph validation, with the diagnostics it produced. |
| [`PhraseNode`](PhraseNode.md) | interface | An exact phrase node. |
| [`PreparedEntity`](PreparedEntity.md) | interface | Phase 12 Sprint 1: Entity data pre-processed for efficient similarity comparisons. Pre-computes normalized Sets once to avoid repeated creat |
| [`ProceduralMemoryEntity`](ProceduralMemoryEntity.md) | type | Utility type for procedural memory entities (future). |
| [`Procedure`](Procedure.md) | interface | Full procedure record. Identified by `id` (caller-supplied or auto-generated by `ProcedureManager.addProcedure`). |
| [`ProcedureFeedback`](ProcedureFeedback.md) | interface | Caller feedback from a single execution, used by `refineProcedure`. |
| [`ProcedureMatch`](ProcedureMatch.md) | interface | Result of a `matchProcedure` call. |
| [`ProcedureStep`](ProcedureStep.md) | interface | Atomic step in a procedure. Steps are ordered by `order` (1-indexed) and may carry parameters consumed by the executor. |
| [`ProfileEntity`](ProfileEntity.md) | interface | Entity representing an agent's profile with static and dynamic facts. |
| [`ProgressCallback`](ProgressCallback.md) | type | Progress callback for batch operations. |
| [`ProgressInfo`](ProgressInfo.md) | interface | Progress information for batch operations. |
| [`ProgressInfoCallback`](ProgressInfoCallback.md) | type | Callback for receiving detailed progress updates. Uses ProgressInfo for rich progress information. (Note: utils/taskScheduler.ts exports a s |
| [`ProgressOptions`](ProgressOptions.md) | interface | Options for operations that support progress reporting. |
| [`ProspectiveEntity`](ProspectiveEntity.md) | interface | Prospective memory — intention-to-act / future-tense memory. |
| [`ProximityNode`](ProximityNode.md) | interface | A proximity search node. |
| [`QueryAnalysis`](QueryAnalysis.md) | interface | Result of analyzing a search query. |
| [`QueryCostEstimate`](QueryCostEstimate.md) | interface | Phase 10 Sprint 4: Result of query cost estimation. |
| [`QueryCostEstimatorOptions`](QueryCostEstimatorOptions.md) | interface | Phase 10 Sprint 4: Options for the QueryCostEstimator. |
| [`QueryLogEntry`](QueryLogEntry.md) | interface | Entry in the query log. |
| [`QueryNode`](QueryNode.md) | type | Union of all query node types. |
| [`QueryPlan`](QueryPlan.md) | interface | Execution plan for a query. |
| [`QueryStage`](QueryStage.md) | interface | A single stage in query execution. |
| [`QueryTrace`](QueryTrace.md) | interface | Complete trace of a search query execution. |
| [`QueryTraceBuilder`](QueryTraceBuilder.md) | class | Builder for creating QueryTrace objects. |
| [`ReadonlyKnowledgeGraph`](ReadonlyKnowledgeGraph.md) | type | Read-only version of KnowledgeGraph for safe cache access. Prevents accidental mutation of cached data. |
| [`ReconstructionDistillationResult`](ReconstructionDistillationResult.md) | interface | Result of running the LLM distillation pipeline over a dialogue. |
| [`ReconstructionOptions`](ReconstructionOptions.md) | interface | Tunables for the reconstruction loop. |
| [`ReconstructionResult`](ReconstructionResult.md) | interface | Final output of an active reconstruction run (Algorithm 1). |
| [`RecordEventInput`](RecordEventInput.md) | interface | Input to `EventManager.recordEvent()`. |
| [`Relation`](Relation.md) | interface | Represents a directed relation between two entities. |
| [`RelationCreatedEvent`](RelationCreatedEvent.md) | interface | Phase 10 Sprint 2: Event emitted when a relation is created. |
| [`RelationDeletedEvent`](RelationDeletedEvent.md) | interface | Phase 10 Sprint 2: Event emitted when a relation is deleted. |
| [`RelationProperties`](RelationProperties.md) | interface | Typed properties for relations. Use this for structured access to common relation attributes. For arbitrary key-value pairs, use the `metada |
| [`RestoreResult`](RestoreResult.md) | interface | Result of a backup restoration operation. |
| [`Result`](Result.md) | type | A value that is either a success (`ok: true` carrying `value`) or a failure (`ok: false` carrying `error`). `E` defaults to `Error`. |
| [`RevisionOp`](RevisionOp.md) | type | A single edit inside a knowledge revision. |
| [`RoleProfile`](RoleProfile.md) | interface | A role profile encapsulates salience weight overrides and context window budget percentages optimised for a specific agent role. |
| [`RuleConditions`](RuleConditions.md) | interface | Conditions for rule evaluation. |
| [`RuleEvaluationResult`](RuleEvaluationResult.md) | interface | Result of rule evaluation. |
| [`SalienceComponents`](SalienceComponents.md) | interface | Component breakdown of salience score. |
| [`SalienceContext`](SalienceContext.md) | interface | Context for salience calculation. |
| [`SalienceEngineConfig`](SalienceEngineConfig.md) | interface | Configuration options for SalienceEngine. All weights should sum to ~1.0 for normalized scores. |
| [`SalienceWeights`](SalienceWeights.md) | interface | Weights for salience calculation components. |
| [`SavedSearch`](SavedSearch.md) | interface | Represents a saved search query that can be executed repeatedly. |
| [`ScoreBoost`](ScoreBoost.md) | interface | A boost factor applied to the score. |
| [`ScoredEntity`](ScoredEntity.md) | interface | Entity with calculated salience score. |
| [`ScoringSignal`](ScoringSignal.md) | interface | A single scoring signal contributing to the total score. |
| [`SearchExplanation`](SearchExplanation.md) | interface | Explanation of why an entity matched a search query. |
| [`SearchMethod`](SearchMethod.md) | type | Phase 10 Sprint 4: Search method types for cost estimation. |
| [`SearchResult`](SearchResult.md) | interface | Represents a search result with relevance scoring and match details. |
| [`SemanticIndexOptions`](SemanticIndexOptions.md) | interface | Phase 4 Sprint 12: Options for semantic search indexing. |
| [`SemanticMemoryEntity`](SemanticMemoryEntity.md) | type | Utility type for semantic memory entities. |
| [`SemanticSearchResult`](SemanticSearchResult.md) | interface | Phase 4 Sprint 10: Result from semantic search operations. |
| [`SessionEntity`](SessionEntity.md) | interface | Entity representing a conversation or task session. |
| [`SessionOutcome`](SessionOutcome.md) | type | Outcome of a completed session. - success: Session achieved its goal - failure: Session failed to achieve its goal - partial: Session partia |
| [`SessionStatus`](SessionStatus.md) | type | Session lifecycle status. - active: Session is currently in progress - completed: Session ended normally - abandoned: Session ended without  |
| [`SkillEntity`](SkillEntity.md) | interface | Entity wrapper for a {@link SkillRecord}. `name` follows `skill-<slug>-<shortId>`. |
| [`SkillEvent`](SkillEvent.md) | interface | Recursa (spec RS-2): event emitted by `SkillManager` after a skill write commits. `skill:added` follows a new skill entity, `skill:updated`  |
| [`SkillId`](SkillId.md) | type | Branded identifier for a skill record. |
| [`SkillKind`](SkillKind.md) | type | Kind of knowledge a skill captures. |
| [`SkillRecord`](SkillRecord.md) | interface | Persisted skill: an Agent-Skills-style unit of retrievable knowledge. `body` is the Markdown instruction text (the SKILL.md body). |
| [`SkillResource`](SkillResource.md) | interface | A bundled file that accompanies a skill (script, reference doc or template). |
| [`SkillSource`](SkillSource.md) | interface | Provenance link retained by every skill, instruction section and navigation node. |
| [`SolveResult`](SolveResult.md) | interface | Output of one solver call. |
| [`SplitStrategyName`](SplitStrategyName.md) | type | Named strategy used to partition tasks into subsets. |
| [`StorageConfig`](StorageConfig.md) | interface | Storage configuration options. |
| [`SubQuery`](SubQuery.md) | interface | A sub-query within a query plan. |
| [`SummarizationResult`](SummarizationResult.md) | interface | Result of observation summarization. |
| [`SymbolicFilters`](SymbolicFilters.md) | interface | Symbolic/metadata filters for search. |
| [`TagAlias`](TagAlias.md) | interface | Represents a tag alias (synonym) mapping. |
| [`TagNode`](TagNode.md) | interface | An associative tag — a short phrase summarising the relational pattern that links a cue to memory content. Tags are the controllable interme |
| [`TaskEntity`](TaskEntity.md) | interface | Entity wrapper for a {@link TaskRecord}. |
| [`TaskPriority`](TaskPriority.md) | enum | Task priority levels. Higher priority tasks are executed first. |
| [`TaskRecord`](TaskRecord.md) | interface | Persisted task: an input plus the rubric used to judge its answer. |
| [`TemporalFocus`](TemporalFocus.md) | type | Temporal focus for salience calculation. |
| [`TemporalRange`](TemporalRange.md) | interface | Temporal range extracted from query. |
| [`TemporalRelation`](TemporalRelation.md) | interface | A relation with temporal validity. Use for time-varying knowledge that has a valid date range. |
| [`TermNode`](TermNode.md) | interface | A simple term node. |
| [`TFIDFIndex`](TFIDFIndex.md) | interface | Pre-calculated TF-IDF index for fast ranked search. |
| [`TokenBreakdown`](TokenBreakdown.md) | interface | Token breakdown by memory type. |
| [`TokenizedEntity`](TokenizedEntity.md) | interface | Phase 4 Sprint 2: Represents a pre-tokenized entity for search optimization. |
| [`TokenTotals`](TokenTotals.md) | interface | Input and output token totals. |
| [`TraversalActionType`](TraversalActionType.md) | type | A traversal action the agent may take over the memory graph (paper §4.1). |
| [`TraversalOptions`](TraversalOptions.md) | interface | Phase 4 Sprint 6: Options for graph traversal algorithms. |
| [`TraversalResult`](TraversalResult.md) | interface | Phase 4 Sprint 6: Result of a graph traversal operation. |
| [`TraversalStep`](TraversalStep.md) | interface | One executed traversal action and the candidates it produced. |
| [`unwrap`](unwrap.md) | function | Return the success value, or **throw** the error. |
| [`unwrapOr`](unwrapOr.md) | function | Return the success value, or `fallback` on failure. |
| [`ValidationIssue`](ValidationIssue.md) | interface | Represents a critical issue found during graph validation. Note: Named ValidationIssue to avoid collision with ValidationError class in util |
| [`ValidationReport`](ValidationReport.md) | interface | Complete validation report for the knowledge graph. |
| [`ValidationWarning`](ValidationWarning.md) | interface | Represents a non-critical warning found during graph validation. |
| [`VectorSearchResult`](VectorSearchResult.md) | interface | Phase 4 Sprint 11: Result from vector similarity search. |
| [`WeightedRelation`](WeightedRelation.md) | interface | A relation that has a weight value (required). Useful for weighted graph algorithms (e.g., shortest path with weights). |
| [`WhoDidWhatEntry`](WhoDidWhatEntry.md) | interface | One row of the `whoDidWhat()` convenience join. |
| [`WhoDidWhatFilter`](WhoDidWhatFilter.md) | interface | Filter for `EventManager.whoDidWhat()`. All criteria are ANDed. |
| [`WildcardNode`](WildcardNode.md) | interface | A wildcard pattern node. |
| [`WorkingMemoryEntity`](WorkingMemoryEntity.md) | type | Utility type for working memory entities. |
| [`WorkingMemoryOptions`](WorkingMemoryOptions.md) | interface | Options for creating working memory. |

<!-- END GENERATED -->
