[MemoryJS Reference](../../index.md) / agent

# agent

<!-- BEGIN GENERATED (api-docs-gen) -->

619 public exports in category **agent**.

| Export | Kind | Description |
| --- | --- | --- |
| [`AbortError`](AbortError.md) | class | Error for work cancelled by an abort signal. |
| [`AcceptDecisionResult`](AcceptDecisionResult.md) | type | Discriminated return from `accept()`. Mirrors `MarkResolvedResult` shape across agent-memory managers. |
| [`AccessStats`](AccessStats.md) | interface | Statistics about an entity's access patterns. |
| [`AccessTracker`](AccessTracker.md) | class | Tracks memory access patterns for decay and retrieval ranking. |
| [`AccessTrackerConfig`](AccessTrackerConfig.md) | interface | Configuration options for AccessTracker. |
| [`AccountantState`](AccountantState.md) | interface | Serializable accountant state, persisted on a leaf-learner run so that rework, signal, stall and phase timing survive a resume. Produced by  |
| [`Action`](Action.md) | interface | One action in a trajectory: the action name, optional parameters and an optional ok or error result. |
| [`ActiveRetrievalConfig`](ActiveRetrievalConfig.md) | interface | Options for {@link ActiveRetrievalController}. |
| [`ActiveRetrievalController`](ActiveRetrievalController.md) | class | Decides whether to retrieve, then runs rounds of ranked search. |
| [`ACTOR_OF_RELATION`](ACTOR_OF_RELATION.md) | const | `<actor> —actor_of→ <event>`. |
| [`AdaptiveResult`](AdaptiveResult.md) | interface | Final result of `adaptiveRetrieve`. |
| [`adaptLLMProvider`](adaptLLMProvider.md) | function | Adapt a search-layer {@link LLMProvider} (optional `getLastUsage`) to {@link PGCompletionProvider}. The base `complete(prompt)` signature ha |
| [`AddExclusionRuleInput`](AddExclusionRuleInput.md) | interface | Input shape for `add`. |
| [`AddHeuristicOptions`](AddHeuristicOptions.md) | interface | Input shape for `add`. |
| [`addrSpan`](addrSpan.md) | function | Smallest and largest valid `e<n>` address among `values`. Non-string and malformed values are ignored. |
| [`AddSkillInput`](AddSkillInput.md) | interface | Input for {@link SkillManager.add}. |
| [`AddTurnOptions`](AddTurnOptions.md) | interface | Input for `MemoryEngine.addTurn`: the session, the speaker role, optional owner ids and scoring hints. |
| [`AddTurnResult`](AddTurnResult.md) | interface | Result of `addTurn`. `entity` is `undefined` when `blocked === true` (the write never happened); narrow on `!blocked` before accessing it. |
| [`AgentMemoryConfig`](AgentMemoryConfig.md) | interface | All sub-configurations are optional — defaults applied by each component. |
| [`AgentMemoryManager`](AgentMemoryManager.md) | class | Unified API for agent memory operations. Component managers are accessible directly via public getters. |
| [`AgentReflectionManager`](AgentReflectionManager.md) | class | Writes, reads, lists and archives reflection entities. |
| [`applyCyclePolicy`](applyCyclePolicy.md) | function | Applies a cycle policy to a graph. |
| [`applyGuardedEdit`](applyGuardedEdit.md) | function | Apply one guarded edit linked to an open failure's blamed component. |
| [`applyOp`](applyOp.md) | function | Apply one revision op to the working state. Returns a rejection reason, or `undefined` on success. The caller writes nothing when any op rej |
| [`ApplyResult`](ApplyResult.md) | type | Result of {@link KnowledgeRepository.applyRevision}. Never thrown. `conflict` also covers an unknown `expectedSnapshotId`. |
| [`ArchiveReflectionResult`](ArchiveReflectionResult.md) | type | Discriminated return from `archive`. Mirrors `MarkResolvedResult`. |
| [`ArtifactManager`](ArtifactManager.md) | class | Manages artifact entities with stable RefIndex-backed naming. |
| [`assertBudgetTokens`](assertBudgetTokens.md) | function | Validate a token budget. |
| [`AttributionMode`](AttributionMode.md) | type | Mode controls whether missing agentId is rejected or auto-substituted. |
| [`auditRubrics`](auditRubrics.md) | function | Audit every criterion of every task and return the defects found. Pure and deterministic: the same input always yields the same issues, in t |
| [`BLOCKED_BY_RELATION`](BLOCKED_BY_RELATION.md) | const | Relation type for blocking relationships |
| [`BootstrapLearner`](BootstrapLearner.md) | interface | Anything with the `learn` method of {@link LeafLearner}. |
| [`Bootstrapper`](Bootstrapper.md) | class | Runs the bootstrap pipeline over a corpus. |
| [`BootstrapperDeps`](BootstrapperDeps.md) | interface | Dependencies of {@link Bootstrapper}. |
| [`BootstrapResult`](BootstrapResult.md) | interface | Result of {@link Bootstrapper.run}. |
| [`BootstrapRunInput`](BootstrapRunInput.md) | interface | Input of {@link Bootstrapper.run}. |
| [`BoundaryRecorder`](BoundaryRecorder.md) | class | Records and reads coverage of corpus regions. |
| [`BoundaryRecorderDeps`](BoundaryRecorderDeps.md) | interface | Dependencies of {@link BoundaryRecorder}. |
| [`BridgePersistResult`](BridgePersistResult.md) | interface | Summary of what a {@link MemoryGraphBridge.persist} call wrote. |
| [`buildInstructionSetEntity`](buildInstructionSetEntity.md) | function | Build the persisted `instruction_set` entity for a record. Exported for `KnowledgeRepository`, which creates sets during rollback. |
| [`buildJudgePrompt`](buildJudgePrompt.md) | function | Build the judge prompt. Task, answer and criteria are fenced as untrusted data. |
| [`buildRefinerPrompt`](buildRefinerPrompt.md) | function | Builds the refiner prompt from the task, mode, tool catalog, attempts, current graph and rejected edits. |
| [`canonicalKnowledgeJson`](canonicalKnowledgeJson.md) | function | Canonical JSON string of `value` (sorted keys, id-sorted record arrays). Two values that differ only in key order or record order serialise  |
| [`CausalChain`](CausalChain.md) | interface | A single causal chain — sequence of entities + edges + composite score. |
| [`CausalCycle`](CausalCycle.md) | interface | A detected causal cycle (entity name appears more than once). |
| [`CausalReasoner`](CausalReasoner.md) | class | Finds causal chains, effects and cycles in the graph. |
| [`CausalReasonerConfig`](CausalReasonerConfig.md) | interface | Options for {@link CausalReasoner}. |
| [`CausalRelationType`](CausalRelationType.md) | type | Recognized causal relation types. Free-form `string` also accepted. |
| [`CHILD_OF_RELATION`](CHILD_OF_RELATION.md) | const | Relation type for parent-child thread relationships |
| [`ChildDriverSource`](ChildDriverSource.md) | interface | Anything that resolves a child trace id to its driver (the learning loop facade does). |
| [`ChildOutcome`](ChildOutcome.md) | interface | Outcome of one child learner, as handed to {@link RevisionMerger.merge }. |
| [`clone`](clone.md) | function | Deep copy of a JSON-compatible value (records hold no Dates or functions). |
| [`ClusterMethod`](ClusterMethod.md) | type | Similarity basis that `clusterTrajectories` uses to group trajectories. |
| [`CognitiveLoadAnalyzer`](CognitiveLoadAnalyzer.md) | class | Analyzes and reduces cognitive load for agent memory sets. |
| [`CognitiveLoadConfig`](CognitiveLoadConfig.md) | interface | Configuration for CognitiveLoadAnalyzer. |
| [`CollaborationAuditEnforcer`](CollaborationAuditEnforcer.md) | class | Wraps `EntityManager` mutations so that each one carries an `agentId`. |
| [`CollaborationAuditEnforcerOptions`](CollaborationAuditEnforcerOptions.md) | interface | Constructor options. |
| [`CollaborativeSynthesis`](CollaborativeSynthesis.md) | class | Collaboratively synthesises context from a seed entity's graph neighbourhood. |
| [`CollaborativeSynthesisConfig`](CollaborativeSynthesisConfig.md) | interface | Configuration for CollaborativeSynthesis. |
| [`compareIds`](compareIds.md) | function | Compare two strings by UTF-16 code unit (locale-independent). |
| [`completeWithBudget`](completeWithBudget.md) | function | Complete with a wall-clock timeout and output-character budget. |
| [`CompositeDistillationPolicy`](CompositeDistillationPolicy.md) | class | Chains multiple distillation policies in sequence. Each policy receives the output of the previous one. The final result is the set of memor |
| [`CompressedMemory`](CompressedMemory.md) | interface | Result of `distill`: a summary, key facts, and the details that it kept and dropped. |
| [`computeEntropy`](computeEntropy.md) | function | Compute Shannon entropy of a string in bits. |
| [`concatTrajectories`](concatTrajectories.md) | function | Concatenate trajectories in the given array order. Each block is `### Task <id> (score <score>)` followed by one `Action` / `Observation` pa |
| [`ConcurrencyStats`](ConcurrencyStats.md) | interface | Counters from one `runAllWithStats` call. |
| [`ConfinedRead`](ConfinedRead.md) | type | Outcome of {@link readConfinedSkillFile}. |
| [`ConfirmationResult`](ConfirmationResult.md) | interface | Result of a confirmation operation. |
| [`ConflictResolver`](ConflictResolver.md) | class | Resolves conflicts between memories from different agents. |
| [`ConflictResolverConfig`](ConflictResolverConfig.md) | interface | Configuration for ConflictResolver. |
| [`ConsolidationCycleResult`](ConsolidationCycleResult.md) | interface | Result of a single consolidation cycle. |
| [`ConsolidationFeedback`](ConsolidationFeedback.md) | interface | Tier-3 corrective-feedback report. Never applied by the consolidator. |
| [`ConsolidationPipeline`](ConsolidationPipeline.md) | class | Orchestrates memory consolidation from working to long-term storage. |
| [`ConsolidationPipelineConfig`](ConsolidationPipelineConfig.md) | interface | Configuration for ConsolidationPipeline. |
| [`ConsolidationScheduler`](ConsolidationScheduler.md) | class | Schedules periodic memory consolidation operations. |
| [`ConsolidationSchedulerConfig`](ConsolidationSchedulerConfig.md) | interface | Configuration for ConsolidationScheduler. |
| [`ContextProfileManager`](ContextProfileManager.md) | class | Manages named context profiles for tuning retrieval strategy. |
| [`ContextWindowManager`](ContextWindowManager.md) | class | Manages memory retrieval within LLM token budget constraints. |
| [`CorpusMapOptions`](CorpusMapOptions.md) | interface | Options for {@link CorpusMapper.map}. |
| [`CorpusMapper`](CorpusMapper.md) | class | Builds navigation maps over corpora. Deterministic for the same inputs: node names derive from source refs and child names, and summaries co |
| [`CorpusMapperDeps`](CorpusMapperDeps.md) | interface | Storage and optional helpers used by {@link CorpusMapper}. |
| [`CorpusSource`](CorpusSource.md) | interface | One document of the corpus. |
| [`coverageEntityName`](coverageEntityName.md) | function | Entity name of a region's coverage record (`coverage-<region-slug>`). Two distinct regions with the same slug are rejected by {@link Boundar |
| [`createCustomProfile`](createCustomProfile.md) | function | Create a custom role profile by merging overrides onto a base profile. |
| [`CreateEpisodeOptions`](CreateEpisodeOptions.md) | interface | Options for creating an episodic memory. |
| [`createInProcessLearnHandler`](createInProcessLearnHandler.md) | function | Create a handler that drives a child run to completion in this process. |
| [`createLeafLearnerDeps`](createLeafLearnerDeps.md) | function | Build the leaf learner's diagnoser and editor adapters over the real RS-15 / RS-16 classes. |
| [`CreateMemoryOptions`](CreateMemoryOptions.md) | interface | Options for `createMemory`. The session id and content are required. The other fields set importance, expiry, owner and visibility. |
| [`CreatePlanOptions`](CreatePlanOptions.md) | interface | Options for `createPlan`. |
| [`createProceduralGraphBacking`](createProceduralGraphBacking.md) | function | Construct the requested PG backing. The `type` field is authoritative — this function does not read `MEMORY_STORAGE_TYPE`. |
| [`CreateWorkThreadOptions`](CreateWorkThreadOptions.md) | interface | Options for creating a work thread. |
| [`CueTagContentGraph`](CueTagContentGraph.md) | class | In-memory associative memory graph with O(1) mapping operators. |
| [`DATA_HANDLING_NOTE`](DATA_HANDLING_NOTE.md) | const | Trailing data-handling block (feature plan 8.4, implementation plan 8.5). Graph attributes, observations, tool results, and prior model outp |
| [`DecayCycleResult`](DecayCycleResult.md) | interface | Result of a manual decay cycle run. |
| [`DecayEngine`](DecayEngine.md) | class | Implements time-based memory importance decay. |
| [`DecayEngineConfig`](DecayEngineConfig.md) | interface | Configuration options for DecayEngine constructor. |
| [`DecayOperationOptions`](DecayOperationOptions.md) | interface | Options for batch decay operations. Extends DecayEngineConfig with operation-specific options. Note: applyDecay is always read-only (never p |
| [`DecayScheduler`](DecayScheduler.md) | class | Schedules periodic decay and forget operations. |
| [`DecaySchedulerConfig`](DecaySchedulerConfig.md) | interface | Configuration for scheduled decay. |
| [`decideValidation`](decideValidation.md) | function | Verdict for a plan from per-task pass results. A task missing from `passes` counts as failing. |
| [`DecisionEntityOptions`](DecisionEntityOptions.md) | interface | Per-record entity-level metadata (importance / owning agent). |
| [`DecisionInput`](DecisionInput.md) | interface | Input shape for `propose()`. |
| [`DecisionManager`](DecisionManager.md) | class | Stores decision records and moves them through the proposed, accepted, rejected and superseded states. |
| [`DecisionRule`](DecisionRule.md) | interface | Token-based boundary that `learnDecisionBoundary` finds between trajectory outcomes. |
| [`decodeLegacyCheckpoint`](decodeLegacyCheckpoint.md) | function | Pure decoder for a single legacy `[CHECKPOINT] {json}` observation line. Returns null when the line is not a well-formed legacy blob. |
| [`decodeLegacyWorkThread`](decodeLegacyWorkThread.md) | function | Pure decoder for the legacy single-JSON-observation thread shape (`JSON.stringify({ title, status, … })` in `observations[0]`). |
| [`decodeProcedure`](decodeProcedure.md) | function | Pure decoder for the legacy JSON-blob observation shape (`[procedure-steps]:` / `[procedure-meta]:` lines). |
| [`DedupTier`](DedupTier.md) | type | Dedup check that matched a duplicate turn: exact, prefix, Jaccard or semantic. |
| [`DEFAULT_CAUSAL_RELATION_TYPES`](DEFAULT_CAUSAL_RELATION_TYPES.md) | const | Default set of relation types treated as causal. |
| [`DEFAULT_CHILD_CONCURRENCY`](DEFAULT_CHILD_CONCURRENCY.md) | const | Concurrency used when a leaf child is driven by the handler (matches `MEMORY_LEARNING_CONCURRENCY`). |
| [`DEFAULT_COVERAGE_BUDGET_TOKENS`](DEFAULT_COVERAGE_BUDGET_TOKENS.md) | const | Default token budget of {@link summarizeCoverage}. |
| [`DEFAULT_MAP_CONCURRENCY`](DEFAULT_MAP_CONCURRENCY.md) | const | Default number of parallel loader, summary and fold calls. |
| [`DEFAULT_PERMISSION_MATRIX`](DEFAULT_PERMISSION_MATRIX.md) | const | Default permission grants. Owner has every permission; admin can read/write/delete but not manage (manage = grant other agents the same role |
| [`DEFAULT_SHARD_SIZE`](DEFAULT_SHARD_SIZE.md) | const | Default number of sources per shard (also the fold fan-in). |
| [`DEFAULT_TASK_COUNT`](DEFAULT_TASK_COUNT.md) | const | Default number of tasks returned. |
| [`DefaultDistillationPolicy`](DefaultDistillationPolicy.md) | class | Default distillation policy using recency + term overlap + importance. |
| [`defaultPartitioner`](defaultPartitioner.md) | function | Default partitioner: one shard per `metadata.group` value when any source carries a group (ungrouped sources share one shard), otherwise fix |
| [`DeterministicJudge`](DeterministicJudge.md) | class | Rule-based {@link RubricJudge}. Never passes `free` criteria. |
| [`DiagnoseItem`](DiagnoseItem.md) | interface | One failed task with its solve result and judged feedback. |
| [`DiagnoseOptions`](DiagnoseOptions.md) | interface | Options for {@link Diagnoser.diagnose}. |
| [`Diagnoser`](Diagnoser.md) | class | Diagnoses failed tasks and records failure memory for knowledge and behaviour failures. |
| [`DiagnoserDeps`](DiagnoserDeps.md) | interface | Dependencies of {@link Diagnoser}. All optional; missing ones disable that evidence source. |
| [`DiagnoserLike`](DiagnoserLike.md) | interface | Diagnoser (RS-15 or a stub). Receives failed tasks with their feedback and any solver answer, and returns diagnoses. |
| [`diffSnapshots`](diffSnapshots.md) | function | Compare two snapshot payloads. Pure: no storage access. |
| [`digestOf`](digestOf.md) | function | SHA-256 digest of the canonical JSON of a knowledge payload. |
| [`DistillationConfig`](DistillationConfig.md) | interface | Configuration for a distillation policy run. |
| [`DistillationPipeline`](DistillationPipeline.md) | class | Orchestrates a sequence of IDistillationPolicy instances. |
| [`DistillationResult`](DistillationResult.md) | interface | Result of a distillation pipeline run. |
| [`DistillationStats`](DistillationStats.md) | interface | Statistics from a distillation run. |
| [`DistilledMemory`](DistilledMemory.md) | interface | A single scored memory after distillation. |
| [`DistillOptions`](DistillOptions.md) | interface | Options for `TrajectoryCompressor.distill`. |
| [`DreamCycleResult`](DreamCycleResult.md) | interface | Aggregate result from one complete dream cycle. |
| [`DreamEngine`](DreamEngine.md) | class | Background memory maintenance engine. |
| [`DreamEngineCallbacks`](DreamEngineCallbacks.md) | interface | Callbacks fired at key lifecycle moments. |
| [`DreamEngineConfig`](DreamEngineConfig.md) | interface | Full configuration for the DreamEngine. |
| [`DreamPhaseConfig`](DreamPhaseConfig.md) | interface | Per-phase enable flags.  All phases default to enabled. |
| [`DreamPhaseResult`](DreamPhaseResult.md) | interface | Result from a single maintenance phase. |
| [`DuplicateCheckResult`](DuplicateCheckResult.md) | interface | Result of a duplicate check. `match` and `tier` are present only when `isDuplicate` is true. |
| [`DuplicateObservationGroup`](DuplicateObservationGroup.md) | interface | A group of duplicate occurrences for one observation. |
| [`DuplicateObservationOccurrence`](DuplicateObservationOccurrence.md) | interface | A single occurrence of a duplicated observation. |
| [`EndSessionResult`](EndSessionResult.md) | interface | Result of ending a session. |
| [`EntityWithContext`](EntityWithContext.md) | interface | Entity result with optional session context. |
| [`EntropyFilterConfig`](EntropyFilterConfig.md) | interface | Configuration for entropy filtering. |
| [`EntropyFilterStage`](EntropyFilterStage.md) | class | ConsolidationPipeline stage that filters out low-entropy observations. |
| [`EpisodicMemoryConfig`](EpisodicMemoryConfig.md) | interface | Configuration for EpisodicMemoryManager. |
| [`EpisodicMemoryManager`](EpisodicMemoryManager.md) | class | Manages episodic memories with temporal and causal structure. |
| [`EpisodicRelations`](EpisodicRelations.md) | const | Relation types for episodic memory structure. |
| [`EvaluateOptions`](EvaluateOptions.md) | interface | Options for {@link Evaluator.evaluate}. |
| [`EvaluateResult`](EvaluateResult.md) | interface | Result of {@link Evaluator.evaluate}. |
| [`evaluationFingerprint`](evaluationFingerprint.md) | function | Computes a fingerprint for evaluation settings, so a cached evaluation is reused only for identical settings. |
| [`Evaluator`](Evaluator.md) | class | Runs solvers and judges over tasks and aggregates the results. |
| [`EvaluatorRule`](EvaluatorRule.md) | interface | Simple rule interface for demonstration. |
| [`EVENT_ENTITY_TYPE`](EVENT_ENTITY_TYPE.md) | const | Entity type of reified event hub entities. |
| [`EVENT_STUB_ENTITY_TYPE`](EVENT_STUB_ENTITY_TYPE.md) | const | Entity type used for auto-created endpoint stubs. Reuses the established lightweight `'concept'` type (see module doc) instead of a bespoke  |
| [`EVENT_TAG`](EVENT_TAG.md) | const | Tag present on every event entity. |
| [`eventEntityName`](eventEntityName.md) | function | Build an event entity name from the naming convention `event-<action>-<shortId>`. Sanitizes `action` the same way `ArtifactManager` sanitize |
| [`EventKeywords`](EventKeywords.md) | interface | Result of the keyword/context introspection tools. |
| [`EventManager`](EventManager.md) | class | Records and queries reified events. Constructor-injected `EntityManager` / `RelationManager` (ProcedureManager house style). |
| [`EventManagerConfig`](EventManagerConfig.md) | interface | Options for `EventManager`. |
| [`EvictionIndex`](EvictionIndex.md) | class | Ordered, in-memory list of eviction ranges. |
| [`EvictionRange`](EvictionRange.md) | interface | One evicted span of interactions. |
| [`ExactDuplicateGroup`](ExactDuplicateGroup.md) | interface | A same-pair group of trivial `relationType` spelling variants (tier 1). |
| [`ExclusionCheckResult`](ExclusionCheckResult.md) | interface | Result of `check()`. |
| [`ExclusionManager`](ExclusionManager.md) | class | Stores `do_not_remember` exclusion rules and matches content against them. |
| [`ExpectedRegion`](ExpectedRegion.md) | type | A region expected in the corpus: a bare name (present when any source exists) or a name with the number of sources it should contain (partia |
| [`Experience`](Experience.md) | interface | Transferable lesson that `synthesizeExperience` produces from a trajectory cluster. |
| [`ExperienceExtractor`](ExperienceExtractor.md) | class | Abstracts reusable rules, patterns, decision boundaries and experiences from trajectories. |
| [`ExperienceExtractorConfig`](ExperienceExtractorConfig.md) | interface | Configuration for `ExperienceExtractor`. |
| [`ExperienceType`](ExperienceType.md) | type | Category of a synthesized experience. |
| [`ExplorationNotes`](ExplorationNotes.md) | class | Writes the exploration cheatsheet for a corpus. |
| [`ExplorationNotesDeps`](ExplorationNotesDeps.md) | interface | Dependencies of {@link ExplorationNotes}. |
| [`ExplorationSkillOps`](ExplorationSkillOps.md) | type | Skill operations used by {@link ExplorationNotes}. |
| [`extractFirstNumber`](extractFirstNumber.md) | function | Extract the first number in a text. Accepts thousands separators (`1,234.5`), a trailing unit (`12 km`), a sign, and a unicode minus. A sign |
| [`extractJson`](extractJson.md) | function | Extract the first JSON object/array from a possibly noisy LLM completion. |
| [`extractSet`](extractSet.md) | function | Extract a set of normalized list items from text. Items are separated by semicolons, newlines, or the word "and"; commas also separate items |
| [`FailureDedupStore`](FailureDedupStore.md) | interface | Store of failure-record ids for dedup. The leaf learner supplies one backed by its persisted run, so a resumed run or a new `Diagnoser` inst |
| [`FailureDistillation`](FailureDistillation.md) | class | Distills lessons from failure sessions by tracing causal chains in episodic memory. |
| [`FailureDistillationConfig`](FailureDistillationConfig.md) | interface | Configuration for FailureDistillation. |
| [`FailureDistillationResult`](FailureDistillationResult.md) | interface | Result of a distillation operation. |
| [`FailureEntityOptions`](FailureEntityOptions.md) | interface | Optional per-record metadata (entity-level fields not on FailureRecord itself). |
| [`FailureGetAllOptions`](FailureGetAllOptions.md) | interface | Options for `getAll`. |
| [`FailureInput`](FailureInput.md) | type | Input shape for `record()` — id / timestamp / lifecycle are manager-managed. |
| [`FailureLookupLike`](FailureLookupLike.md) | interface | Structural view of `FailureManager.lookupForTask`. Failures are returned newest-relevant first; the default status filter is `'open'`. |
| [`FailureLookupOptions`](FailureLookupOptions.md) | interface | Options for `lookupForTask`. |
| [`FailureManager`](FailureManager.md) | class | Manages structured failure-memory records. |
| [`FailureManagerConfig`](FailureManagerConfig.md) | interface | Configuration for `FailureManager`. |
| [`fitInOrder`](fitInOrder.md) | function | Keep the longest prefix of `items` whose rendering stays within the budget. Stops at the first item that would overflow, so earlier items (h |
| [`fitSkillSectionToBudget`](fitSkillSectionToBudget.md) | function | Largest word prefix of the body whose section fits `remaining`. |
| [`FLOW_TAG_PREFIX`](FLOW_TAG_PREFIX.md) | const | Tag prefix carrying the flow key: `flow:<key>`. |
| [`ForContextOptions`](ForContextOptions.md) | interface | Options for `ProjectContextManager.forContext`. |
| [`formatEvictionLine`](formatEvictionLine.md) | function | Format a range as an `[evicted]` line. |
| [`FULL_GRAPH_CONTEXT_DESC`](FULL_GRAPH_CONTEXT_DESC.md) | const | Full-graph `{graph_context_desc}` binding (paper text). |
| [`FULL_GRAPH_SOURCE`](FULL_GRAPH_SOURCE.md) | const | Full-graph `{graph_source}` binding (paper text). |
| [`GeneratedTasks`](GeneratedTasks.md) | interface | Result of {@link PracticeTaskGenerator.generate}. |
| [`generateGuidance`](generateGuidance.md) | function | Locate the active node, serialize local or full context, then generate or return attributes according to `options.guidanceMode`. |
| [`GenerateTasksInput`](GenerateTasksInput.md) | interface | Input of {@link PracticeTaskGenerator.generate}. |
| [`getRoleProfile`](getRoleProfile.md) | function | Get a built-in role profile by role name. |
| [`GetWeightedOptions`](GetWeightedOptions.md) | interface | Options for `get_weighted` retrieval. |
| [`Granularity`](Granularity.md) | type | Detail level that `abstractAtLevel` produces. |
| [`graphDigest`](graphDigest.md) | function | Semantic digest of a snapshot. Excludes `graphId`, `revisionId`, `parentRevisionId`, and any timestamps. |
| [`GroupingResult`](GroupingResult.md) | interface | Result of grouping similar observations. |
| [`GuardedChange`](GuardedChange.md) | interface | One bounded change; `targetId` must equal the failure's blamed component id. |
| [`GuardedEditContext`](GuardedEditContext.md) | interface | Dependencies for {@link applyGuardedEdit}. |
| [`GuardedEditError`](GuardedEditError.md) | class | Thrown when a guarded edit is rejected before or during commit. |
| [`GuardedEditErrorCode`](GuardedEditErrorCode.md) | type | Error codes returned by {@link applyGuardedEdit}. |
| [`GuardedEditResult`](GuardedEditResult.md) | type | Result of a successful guarded edit. |
| [`GuardedScalarField`](GuardedScalarField.md) | type | Scalar entity fields that a guarded edit may patch. |
| [`GUIDANCE_PROMPT_TEMPLATE`](GUIDANCE_PROMPT_TEMPLATE.md) | const | Paper guidance-generation prompt (local subgraph; default). |
| [`HAS_CHECKPOINT_RELATION`](HAS_CHECKPOINT_RELATION.md) | const | Relation type: session —has_checkpoint→ checkpoint entity. |
| [`HeuristicConflict`](HeuristicConflict.md) | interface | Pair-wise conflict detection result. |
| [`HeuristicExtractionStage`](HeuristicExtractionStage.md) | class | Pipeline stage that crystallises resolved `FailureRecord`s and qualifying `ReflectionRecord`s into `HeuristicEntity` records. |
| [`HeuristicExtractionStageConfig`](HeuristicExtractionStageConfig.md) | interface | Configuration for `HeuristicExtractionStage`. |
| [`HeuristicGuideline`](HeuristicGuideline.md) | interface | Template pattern that `abstractPattern` finds across trajectories. `variables` holds the parts that change between occurrences. |
| [`HeuristicManager`](HeuristicManager.md) | class | Storage-backed heuristic registry. |
| [`HeuristicMatch`](HeuristicMatch.md) | interface | Result of a `match` query. |
| [`HeuristicUpdateResult`](HeuristicUpdateResult.md) | type | Discriminated result from `reinforce` / `recordContradiction`. Mirrors the `MarkResolvedResult` / `ArchiveReflectionResult` shape (Sprint cr |
| [`idDelta`](idDelta.md) | function | Ids in `to` but not `from` (`added`) and in `from` but not `to` (`removed`). |
| [`IdDelta`](IdDelta-interface-2.md) | interface | Added and removed identifiers between two sets (`removed` is the mirror of `added`). |
| [`IDistillationPolicy`](IDistillationPolicy.md) | interface | Interface for custom distillation policies. Implement this to plug in domain-specific filtering logic. |
| [`IMemoryBackend`](IMemoryBackend.md) | interface | The agent-memory-flavored backend contract. Adapters: - `InMemoryBackend` — ephemeral `Map<sessionId, MemoryTurn[]>`, default. - `SQLiteBack |
| [`ImportanceScorer`](ImportanceScorer.md) | class | Scores new content on the 0-10 importance scale. |
| [`ImportanceScorerConfig`](ImportanceScorerConfig.md) | interface | Configuration for `ImportanceScorer`. The three weights combine the length, keyword and overlap signals. The defaults are 0.3, 0.4 and 0.3. |
| [`ImportConflict`](ImportConflict.md) | interface | A file and entity that both changed since the last publish. |
| [`ImportParseError`](ImportParseError.md) | interface | A file that could not be parsed. |
| [`ImportReport`](ImportReport.md) | interface | Result of {@link SkillPublisher.importSkills}. |
| [`InMemoryBackend`](InMemoryBackend.md) | class | Ephemeral `IMemoryBackend` that keeps turns in a per-session in-process list. |
| [`InMemoryProceduralGraphBacking`](InMemoryProceduralGraphBacking.md) | class | Procedural Graph backing that keeps all state in memory. The state is lost when the process exits. |
| [`InProcessSubagentRunner`](InProcessSubagentRunner.md) | class | Runs subagent tasks by calling a handler map in the current process. |
| [`InstructionHistorySource`](InstructionHistorySource.md) | interface | Read-only view of a transition ledger (structural; `TransitionLedger` satisfies it). |
| [`InstructionItem`](InstructionItem.md) | interface | One section flattened for rendering, tagged with its owning set. |
| [`instructionItemsFor`](instructionItemsFor.md) | function | Sections applicable to `role`: sets with that exact role plus `shared` sets. Sets are ordered by creation time then id; sections keep their  |
| [`InstructionPatchResult`](InstructionPatchResult.md) | type | Outcome of {@link InstructionSetManager.patchSection}. |
| [`InstructionSetManager`](InstructionSetManager.md) | class | Storage-backed registry of instruction sets. |
| [`InstructionSetManagerOptions`](InstructionSetManagerOptions.md) | interface | Options for {@link InstructionSetManager}. |
| [`InteractionAppendInput`](InteractionAppendInput.md) | interface | Caller input for `InteractionLog.append`. `addr`, `bytes` and `spill` are computed. |
| [`InteractionKind`](InteractionKind.md) | type | One of the record kinds in {@link INTERACTION_KINDS}. |
| [`InteractionLog`](InteractionLog.md) | class | Append-only interaction log with addressed records, spill to blobs, and excerpt-only selection. |
| [`InteractionLogError`](InteractionLogError.md) | class | Error thrown by the InteractionLog for invalid input, a bad regex, a closed log, or an unsafe blob path. |
| [`InteractionLogOptions`](InteractionLogOptions.md) | interface | Construction options for {@link InteractionLog }. |
| [`InteractionRecord`](InteractionRecord.md) | interface | One stored interaction. `content` holds at most `maxInlineBytes` bytes when `spill` is set; the full text lives in the blob at `spill.path`. |
| [`InteractionSpill`](InteractionSpill.md) | interface | Pointer to content that was written out of line to a blob file. |
| [`InverseDuplicatePair`](InverseDuplicatePair.md) | interface | A bidirectional-marked relation that exists in both directions (tier 1). |
| [`IProceduralGraphBacking`](IProceduralGraphBacking.md) | interface | Storage contract for Procedural Graphs. |
| [`isPartition`](isPartition.md) | function | Check that `subsets` is a partition of `tasks`: every task id appears exactly once, no subset is empty, and no id appears that is not a task |
| [`ISummarizationProvider`](ISummarizationProvider.md) | interface | Interface for summarization providers. |
| [`JsonlProceduralGraphBacking`](JsonlProceduralGraphBacking.md) | class | Procedural Graph backing that stores state in one JSONL file. |
| [`JudgeAnswer`](JudgeAnswer.md) | interface | Answer produced by the solver, handed to the judge in a `judge` step. |
| [`judgeCriterion`](judgeCriterion.md) | function | Judge one criterion by its kind. |
| [`KnowledgeDiff`](KnowledgeDiff.md) | interface | Difference between two knowledge snapshots, read as "source a to target b". `diffSnapshots(b, a)` is the exact mirror: every `added` becomes |
| [`KnowledgeEditContext`](KnowledgeEditContext.md) | interface | Context for one edit call. |
| [`KnowledgeEditor`](KnowledgeEditor.md) | class | Turns diagnoses into a knowledge revision without writing to the repository. |
| [`KnowledgeEditorDeps`](KnowledgeEditorDeps.md) | interface | Dependencies of {@link KnowledgeEditor}. |
| [`KnowledgeEditorLike`](KnowledgeEditorLike.md) | interface | Knowledge editor (RS-16 or a stub). Turns diagnoses into one revision and never writes to `K`. |
| [`KnowledgeLayerBudgets`](KnowledgeLayerBudgets.md) | interface | Token budgets for {@link knowledgeLayersForWakeUp}. |
| [`KnowledgeLayers`](KnowledgeLayers.md) | interface | Markdown fragments to append to L0 and L1. Either may be empty. |
| [`knowledgeLayersForWakeUp`](knowledgeLayersForWakeUp.md) | function | Load shared instructions for L0 and matched skill bodies for L1. |
| [`KnowledgeRepository`](KnowledgeRepository.md) | class | The Recursa knowledge repository `K`: snapshots, diffs, validated revisions, rollback and budgeted context loading. Composes skills + instru |
| [`KnowledgeRepositoryLike`](KnowledgeRepositoryLike.md) | type | Structural view of a knowledge repository: only `loadForContext` is used. |
| [`KnowledgeRepositoryOptions`](KnowledgeRepositoryOptions.md) | interface | Dependencies of a {@link KnowledgeRepository}. |
| [`LeafCallContext`](LeafCallContext.md) | interface | Round context passed as the last argument of a diagnoser or editor call. The learner always supplies it; a stub may ignore it. Built by `Lea |
| [`LeafDepsParts`](LeafDepsParts.md) | interface | Parts needed to build the leaf learner's diagnoser and editor adapters. |
| [`LeafLearner`](LeafLearner.md) | class | Resumable leaf learner. Each public call loads the run from its trace, advances it, and saves it, so a reopened storage continues where it s |
| [`LeafLearnerDeps`](LeafLearnerDeps.md) | interface | The two callback adapters a {@link LeafLearner } is constructed with. |
| [`LeafLearnerOptions`](LeafLearnerOptions.md) | interface | Dependencies and settings of a {@link LeafLearner }. |
| [`LeafStartOptions`](LeafStartOptions.md) | type | Input of {@link LeafLearner.start } and {@link LeafLearner.learn }. |
| [`LearningAccountant`](LearningAccountant.md) | class | Counts learning waste and signal, and enforces budgets. |
| [`LearningAccountantOptions`](LearningAccountantOptions.md) | interface | Options for {@link LearningAccountant}. |
| [`LearningDeps`](LearningDeps.md) | interface | Dependencies injected into a learner. |
| [`LearningLoadedKnowledge`](LearningLoadedKnowledge.md) | interface | Result of {@link KnowledgeRepository.loadForContext}. |
| [`LearningReflector`](LearningReflector.md) | class | Writes one learning reflection per round. |
| [`LearningReflectorOptions`](LearningReflectorOptions.md) | interface | Options of {@link LearningReflector}. |
| [`LearningSolver`](LearningSolver.md) | interface | Answers one solver call per task; the solver never sees the rubric. Named `LearningSolver` because the evaluation module's `Solver` is a pla |
| [`LearningTrace`](LearningTrace.md) | class | Persistence and tree access for learning traces (spec RS-22). |
| [`LearningTraceDeps`](LearningTraceDeps.md) | interface | Write and relation paths used by {@link LearningTrace}. |
| [`LearningTraceOptions`](LearningTraceOptions.md) | interface | Options for {@link LearningTrace}. |
| [`LearnTaskInput`](LearnTaskInput.md) | interface | Input of a `kind: 'learn'` task handled by {@link createInProcessLearnHandler}. |
| [`ListDecisionsOptions`](ListDecisionsOptions.md) | interface | Options for `list()`. |
| [`ListPlansOptions`](ListPlansOptions.md) | interface | Filter for `listPlans`. |
| [`ListReflectionsOptions`](ListReflectionsOptions.md) | interface | Filters for `AgentReflectionManager.list`. All fields are optional. An empty object lists every reflection that is not archived. |
| [`listRoleProfiles`](listRoleProfiles.md) | function | List all built-in role profiles. |
| [`LLMRubricJudge`](LLMRubricJudge.md) | class | {@link RubricJudge} that asks an LLM for verdicts and falls back per criterion. |
| [`LLMRubricJudgeOptions`](LLMRubricJudgeOptions.md) | interface | Options for {@link LLMRubricJudge}. |
| [`LLMSummarizationProvider`](LLMSummarizationProvider.md) | class | Summarization provider that asks an LLM for one summary. |
| [`loadConfigFromEnv`](loadConfigFromEnv.md) | function | Load configuration from AGENT_MEMORY_* environment variables. |
| [`LoadedKnowledge`](LoadedKnowledge.md) | interface | Result of {@link KnowledgeRepository.loadForContext}. |
| [`LoadForContextOptions`](LoadForContextOptions.md) | interface | Options for {@link KnowledgeRepository.loadForContext}. |
| [`loadOptionalYaml`](loadOptionalYaml.md) | function | Load the optional `yaml` package. Resolves to `undefined` when it is not installed. The specifier is a variable so bundlers do not try to re |
| [`LOCAL_GRAPH_CONTEXT_DESC`](LOCAL_GRAPH_CONTEXT_DESC.md) | const | Local-subgraph `{graph_context_desc}` binding (MemoryJS wording). |
| [`LOCAL_GRAPH_SOURCE`](LOCAL_GRAPH_SOURCE.md) | const | Local-subgraph `{graph_source}` binding. |
| [`localizeForGuidance`](localizeForGuidance.md) | function | PG-03 locate + extract: exact-id match (plus optional action binding outside paper-compatible mode), then the outgoing `hopLimit` neighborho |
| [`LOCATED_AT_RELATION`](LOCATED_AT_RELATION.md) | const | Relation from a leaf navigation node to the `source` entity it was read from. |
| [`MAX_KEY_INSIGHTS`](MAX_KEY_INSIGHTS.md) | const | Maximum number of key insights stored on a reflection. |
| [`MAX_REF_CHARS`](MAX_REF_CHARS.md) | const | Maximum length of a source ref: the spec's 512-character ceiling, lowered so that the `source:<ref>` entity name stays within the 500-charac |
| [`MemoryContradiction`](MemoryContradiction.md) | interface | Per-spec extended `MemoryContradiction` shape with a conflict type and severity tag. The lighter `ContradictionDetector.Contradiction` shape |
| [`MemoryDistiller`](MemoryDistiller.md) | class | Turns raw dialogue turns into Cue-Tag-Content graph elements. |
| [`MemoryEngine`](MemoryEngine.md) | class | Adds conversation turns to memory with a tiered dedup chain and importance scoring. |
| [`MemoryEngineConfig`](MemoryEngineConfig.md) | interface | Configuration for `MemoryEngine`: dedup thresholds, the dedup scan window, the per-session turn limit and optional semantic dedup. |
| [`MemoryEngineEventName`](MemoryEngineEventName.md) | type | Names of the events that `MemoryEngine.events` emits. |
| [`MemoryFormatter`](MemoryFormatter.md) | class | Formats memories for LLM consumption. |
| [`MemoryFormatterConfig`](MemoryFormatterConfig.md) | interface | Configuration for MemoryFormatter. |
| [`MemoryGraphBridge`](MemoryGraphBridge.md) | class | Writes Cue-Tag-Content nodes into the MemoryJS episodic, semantic and topic memory, so reconstructed memory persists. |
| [`MemoryReconstructor`](MemoryReconstructor.md) | class | Answers a query by multi-step traversal of the Cue-Tag-Content graph. |
| [`MemoryToolkit`](MemoryToolkit.md) | class | The MRAgent traversal toolkit. Stateless over the graph — each call is a pure mapping operator invocation, which keeps memory access interpr |
| [`MemoryTurn`](MemoryTurn.md) | interface | The unit of conversation memory the backend round-trips. Distinct from `AgentEntity`: this is a thinner shape designed to map cleanly to PRD |
| [`MemoryValidationIssue`](MemoryValidationIssue.md) | interface | Per-issue annotation produced by `validateConsistency` / `validateTemporalOrder`. Named `MemoryValidationIssue` to avoid collision with the  |
| [`MemoryValidationResult`](MemoryValidationResult.md) | interface | Composite result returned by the `validate*` methods. Distinct from the existing `ContradictionDetector.Contradiction` shape because it span |
| [`MemoryValidator`](MemoryValidator.md) | class | Checks memories for contradictions, temporal order and reliability. |
| [`MemoryValidatorConfig`](MemoryValidatorConfig.md) | interface | Configuration for `MemoryValidator`. |
| [`MemoryValidatorContradiction`](MemoryValidatorContradiction.md) | interface | Per-spec extended `MemoryContradiction` shape with a conflict type and severity tag. The lighter `ContradictionDetector.Contradiction` shape |
| [`mergeConfig`](mergeConfig.md) | function | Merge user config with env config, removing undefined values. |
| [`MergeDeps`](MergeDeps.md) | interface | Solver and judge used to validate a merged revision (and to drive leaf children in-process). |
| [`MergeOutcome`](MergeOutcome.md) | interface | Outcome of {@link RecursiveLearner.merge}. |
| [`migrateLegacyProcedures`](migrateLegacyProcedures.md) | function | Scan every `entityType: 'procedure'` entity and migrate any that still use the legacy JSON-blob encoding to the decomposed graph shape. |
| [`migrateLegacySessionCheckpoints`](migrateLegacySessionCheckpoints.md) | function | Scan every session entity and migrate any legacy `[CHECKPOINT] {json}` blob observations to the decomposed graph shape (checkpoint entities  |
| [`migrateLegacyWorkThreads`](migrateLegacyWorkThreads.md) | function | Scan every `entityType: 'work_thread'` entity and migrate any that still use the legacy single-JSON-observation encoding to the decomposed s |
| [`mintSkillId`](mintSkillId.md) | function | Mint a skill id `skill-<slug>-<8 hex>`. |
| [`MultiAgentConfig`](MultiAgentConfig.md) | interface | Configuration for MultiAgentMemoryManager. |
| [`MultiAgentMemoryManager`](MultiAgentMemoryManager.md) | class | Manages memory for multiple AI agents. |
| [`navigationLeafName`](navigationLeafName.md) | function | Stable name of the leaf node for a source reference (`nav-0-<hash>`). |
| [`NavigationMap`](NavigationMap.md) | interface | Result of a corpus mapping. |
| [`NoOpDistillationPolicy`](NoOpDistillationPolicy.md) | class | Pass-through policy that keeps all memories unchanged. Used as the default when no distillation is configured. |
| [`normalizeKey`](normalizeKey.md) | function | Normalise cue/tag surface text into a stable lookup id. |
| [`normalizeRelationType`](normalizeRelationType.md) | function | Normalize a `relationType` for trivial-variant comparison: camelCase → snake, hyphens/spaces → underscores, lowercase. `WorksAt`, `works-at` |
| [`normalizeText`](normalizeText.md) | function | Normalize text for comparison: NFKD with combining marks removed (`café` → `cafe`), periods inside dotted initialisms removed (`U.S.A.` → `u |
| [`noteHelped`](noteHelped.md) | function | Publish a guarded-edit version (or un-archive it) and record that it helped a task. |
| [`NotesBullet`](NotesBullet.md) | interface | One cheatsheet bullet. |
| [`ObservationDedupFilter`](ObservationDedupFilter.md) | interface | Optional filter for `findDuplicateObservations`. |
| [`ObservationDedupManager`](ObservationDedupManager.md) | class | Finds observations that repeat across different entities. |
| [`ObservationDedupManagerConfig`](ObservationDedupManagerConfig.md) | interface | Optional manager-level configuration (e.g. Jaccard threshold). |
| [`ObservationDedupReportStage`](ObservationDedupReportStage.md) | class | Diagnostic `PipelineStage` that reports cross-entity duplicate observations without mutating anything. Emits one `[info]`-prefixed entry per |
| [`ObservationDedupReportStageConfig`](ObservationDedupReportStageConfig.md) | interface | Configuration for `ObservationDedupReportStage`. |
| [`ObservationScore`](ObservationScore.md) | interface | Scored observation with metadata from the pipeline. |
| [`ObserverPipeline`](ObserverPipeline.md) | class | Event-driven observation processing pipeline. |
| [`ObserverPipelineOptions`](ObserverPipelineOptions.md) | interface | Configuration options for the ObserverPipeline. |
| [`ObserverPipelineStats`](ObserverPipelineStats.md) | interface | Processing statistics for the pipeline. |
| [`OCCURRED_IN_RELATION`](OCCURRED_IN_RELATION.md) | const | `<event> —occurred_in→ <context/location entity>`. |
| [`Outcome`](Outcome.md) | type | Result of a trajectory. `unknown` marks a trajectory with no recorded result. |
| [`ParsedSkillDocument`](ParsedSkillDocument.md) | interface | Fields a SKILL.md file carries. Identifiers, stats and timestamps stay on the entity. |
| [`parseEditSet`](parseEditSet.md) | function | Strict refiner-output parser (feature plan 9.4). Input must be a single raw JSON object — no fences, no surrounding prose. |
| [`parseSkillMarkdown`](parseSkillMarkdown.md) | function | Parse SKILL.md text. Returns `{ ok: false, line, reason }` for the first construct the active grammar cannot accept; never throws on bad inp |
| [`ParseSkillOptions`](ParseSkillOptions.md) | interface | Options for {@link parseSkillMarkdown}. |
| [`parseSnapshot`](parseSnapshot.md) | function | Parse an imported snapshot. Absent `condition` / `guidance` / `pitfalls` fields normalize to `null` (PG-02 / A11) and are reported as `missi |
| [`PARTICIPANT_IN_RELATION`](PARTICIPANT_IN_RELATION.md) | const | `<participant> —participant_in→ <event>`. |
| [`Partitioner`](Partitioner.md) | type | Splits sources into shards. Every input source must appear in exactly one shard and no shard may be empty; the mapper rejects anything else. |
| [`passesEntropyFilter`](passesEntropyFilter.md) | function | Returns true if the content has sufficient information entropy to be worth storing. |
| [`PatternDetector`](PatternDetector.md) | class | Detects recurring patterns in text observations. |
| [`Permission`](Permission.md) | type | Operations that can be permission-checked. |
| [`PermissionMatrix`](PermissionMatrix.md) | type | Mapping from role to permissions. Keys are roles; values are sets. |
| [`PermissionMatrixRow`](PermissionMatrixRow.md) | type | Permission set granted to a role per resource type. |
| [`permissionsForRole`](permissionsForRole.md) | function | Look up granted permissions for a role, applying any per-resource overrides. Returns the empty set when the role is unknown — fail-safe defa |
| [`PG_LIMITS`](PG_LIMITS.md) | const | *Unverified: no doc comment* |
| [`pgCanonicalJson`](pgCanonicalJson.md) | function | Recursively sort object keys and stringify with no whitespace. Arrays keep their given order. `JSON.stringify` Unicode escapes are stable. |
| [`PGCommitInput`](PGCommitInput.md) | interface | Input to commit a retained revision: the expected head version, the revision, its validation report, and the round record. |
| [`PGCommitResult`](PGCommitResult.md) | type | Result of a head change. `conflict` means the head version did not match the expected version. |
| [`PGCompletionProvider`](PGCompletionProvider.md) | interface | Text-completion provider for Procedural Graph guidance and refinement. |
| [`PGEdgeSchema`](PGEdgeSchema.md) | const | *Unverified: no doc comment* |
| [`PGEditSetSchema`](PGEditSetSchema.md) | const | *Unverified: no doc comment* |
| [`PGEvolutionDependencies`](PGEvolutionDependencies.md) | interface | Caller-supplied callbacks for one evolution run. |
| [`PGEvolutionOptions`](PGEvolutionOptions.md) | interface | Settings for one {@link ProceduralGraphEvolution.run} call: the graph, the task sets, the round and token limits, and the cycle policy. |
| [`PGEvolutionResult`](PGEvolutionResult.md) | interface | Outcome of an evolution run: the run id and manifest, the retained revision, the per-round records, and the stop reason. |
| [`PGEvolutionStopReason`](PGEvolutionStopReason.md) | type | Why {@link ProceduralGraphEvolution.run} returned. |
| [`PGGraphStats`](PGGraphStats.md) | interface | Result of {@link ProceduralGraphManager.stats}. |
| [`PGNodeSchema`](PGNodeSchema.md) | const | *Unverified: no doc comment* |
| [`PGPolicy`](PGPolicy.md) | interface | Access and audit hooks for {@link ProceduralGraphManager}. |
| [`PGRefinerInput`](PGRefinerInput.md) | interface | Bindings for the paper refiner prompt (feature plan 8.5). |
| [`pgRenderTemplate`](pgRenderTemplate.md) | function | Replace `{identifier}` tokens whose names appear in `bindings`. Literal JSON braces in the refiner output-format block are left intact becau |
| [`PGSerializerStyle`](PGSerializerStyle.md) | type | Text format for serialized graphs: the paper format or the MemoryJS format. |
| [`PGSessionOptions`](PGSessionOptions.md) | interface | Session options (feature plan 4.8). |
| [`pgSha256Hex`](pgSha256Hex.md) | function | Computes the SHA-256 hash of a UTF-8 string. |
| [`PGSnapshotSchema`](PGSnapshotSchema.md) | const | *Unverified: no doc comment* |
| [`pgStorageKey`](pgStorageKey.md) | function | Bounded storage key: `pg:<kind>:<sha256(canonicalJson(tuple))>`. Always well under 100 characters (A5). |
| [`PGTokenizer`](PGTokenizer.md) | interface | Tokenizer that converts text to token ids and back. |
| [`PGValidatorOptions`](PGValidatorOptions.md) | interface | Options for snapshot validation: the tool catalog and whether to enforce it, paper-compatible mode, static mode, and the baseline node ids. |
| [`PipelineStage`](PipelineStage.md) | interface | Interface for pluggable pipeline stages. |
| [`PlanManager`](PlanManager.md) | class | Manages plan / goal-stack records. |
| [`PlanManagerConfig`](PlanManagerConfig.md) | interface | Configuration for `PlanManager`. |
| [`PlannedWrite`](PlannedWrite.md) | type | Pre-write plan entry; `origin` is the revision op index responsible for it. |
| [`planValidation`](planValidation.md) | function | Apply a revision to a scratch copy and select the tasks to validate, with the knowledge each one is solved with. Storage is read (to seed th |
| [`planWrites`](planWrites.md) | function | Diff the working state against live entities into a write plan. Records compared canonically, so unchanged entities are not rewritten. |
| [`PracticeTaskGenerator`](PracticeTaskGenerator.md) | class | Generates practice tasks and persists them. |
| [`PracticeTaskGeneratorDeps`](PracticeTaskGeneratorDeps.md) | interface | Dependencies of {@link PracticeTaskGenerator}. |
| [`PredicateEvaluator`](PredicateEvaluator.md) | type | Evaluates the predicate of a `conditional` trigger during `tick()`. |
| [`prepareCandidate`](prepareCandidate.md) | function | Builds and validates the next candidate revision from a retained graph and an edit set. |
| [`PrioritizeOptions`](PrioritizeOptions.md) | interface | Options for {@link ContextWindowManager.prioritize}. |
| [`ProceduralGraph`](ProceduralGraph.md) | class | Immutable, indexed view of one Procedural Graph snapshot. |
| [`ProceduralGraphEvolution`](ProceduralGraphEvolution.md) | class | Runs offline self-evolution of a Procedural Graph. |
| [`ProceduralGraphManager`](ProceduralGraphManager.md) | class | Public entry point to create, read, guide, evolve and import Procedural Graphs. |
| [`ProceduralGraphManagerConfig`](ProceduralGraphManagerConfig.md) | interface | Options for {@link ProceduralGraphManager}. |
| [`ProceduralGraphSession`](ProceduralGraphSession.md) | class | Guidance session pinned to one frozen graph revision. |
| [`PROCEDURE_ENTITY_TYPE`](PROCEDURE_ENTITY_TYPE.md) | const | *Unverified: no doc comment* |
| [`PROCEDURE_NAME_ENTITY_TYPE`](PROCEDURE_NAME_ENTITY_TYPE.md) | const | Entity type of the companion entity that holds a procedure's name. |
| [`ProcedureInvoker`](ProcedureInvoker.md) | type | Callback fired when a prospective intention with `action.kind === 'invoke'` activates. Dependency-injected per D1 so the manager doesn't imp |
| [`ProcedureManager`](ProcedureManager.md) | class | Adds, loads, matches and refines stored procedures. |
| [`ProcedureManagerConfig`](ProcedureManagerConfig.md) | interface | Options for {@link ProcedureManager}. |
| [`ProcedureStore`](ProcedureStore.md) | class | Saves and loads procedures as graph entities and relations. |
| [`procedureToGraphInput`](procedureToGraphInput.md) | function | Convert a stored procedure into graph nodes/edges plus conversion notes. |
| [`ProfileConfig`](ProfileConfig.md) | interface | Configuration for a context profile. |
| [`ProfileManager`](ProfileManager.md) | class | Reads and updates user profiles that are stored as `profile` entities. |
| [`ProfileManagerConfig`](ProfileManagerConfig.md) | interface | Configuration for `ProfileManager`: thresholds that classify facts as static or dynamic, the dynamic fact limit and automatic extraction. |
| [`ProfileOptions`](ProfileOptions.md) | interface | Scope of a profile. The project id and the agent id select the profile entity. |
| [`ProfileResponse`](ProfileResponse.md) | interface | Profile facts in a static list and a dynamic list, with the name of the backing entity. |
| [`ProjectContextManager`](ProjectContextManager.md) | class | Stores one structured project-context record for each project id. |
| [`ProjectContextManagerConfig`](ProjectContextManagerConfig.md) | interface | Configuration for `ProjectContextManager`. |
| [`ProjectContextUpsertInput`](ProjectContextUpsertInput.md) | interface | Input shape for `upsert`. |
| [`PromotionCriteria`](PromotionCriteria.md) | interface | Criteria for identifying promotion candidates. |
| [`PromotionMarkOptions`](PromotionMarkOptions.md) | interface | Options for marking memory for promotion. |
| [`PromotionResult`](PromotionResult.md) | interface | Result of a promotion operation. |
| [`proposeEdits`](proposeEdits.md) | function | Asks the refiner model for an edit set and parses the response. |
| [`ProspectiveMemoryConfig`](ProspectiveMemoryConfig.md) | interface | Configuration for `ProspectiveMemoryManager`. |
| [`ProspectiveMemoryManager`](ProspectiveMemoryManager.md) | class | Manages prospective memories with time / event / conditional triggers. |
| [`ProspectivePromotionStage`](ProspectivePromotionStage.md) | class | Pipeline stage that promotes fired prospective intentions to episodic memory. Closes the prospective-memory lifecycle: a fired intention who |
| [`PublishOptions`](PublishOptions.md) | interface | Options for {@link SkillPublisher.publish}. |
| [`PublishResult`](PublishResult.md) | interface | Result of {@link SkillPublisher.publish}. |
| [`PushSubGoalOptions`](PushSubGoalOptions.md) | interface | Options for `pushSubGoal`. |
| [`QueryRewriter`](QueryRewriter.md) | class | Expands a query with frequent tokens from result snippets. The rewriter needs no LLM. |
| [`RangeOptions`](RangeOptions.md) | interface | Options for {@link InteractionLog.range }. |
| [`RbacMiddleware`](RbacMiddleware.md) | class | RBAC policy that grants or denies an action from the role assignments of the agent and the permission matrix. |
| [`RbacMiddlewareOptions`](RbacMiddlewareOptions.md) | interface | Options for {@link RbacMiddleware}. |
| [`RbacPolicy`](RbacPolicy.md) | interface | RBAC policy contract. `RbacMiddleware` implements this; consumers can also drop in their own policy if the default matrix is insufficient. |
| [`readConfinedSkillFile`](readConfinedSkillFile.md) | function | Read `<root>/<id>/SKILL.md` only when it is a regular file (not a symlink) whose real path lies inside the real path of `root`. |
| [`ReconstructiveBacking`](ReconstructiveBacking.md) | interface | The live-store dependencies the bridge writes through. Satisfied by the `ManagerContext` managers (`entityManager`, `relationManager`, `sema |
| [`ReconstructiveMemory`](ReconstructiveMemory.md) | class | Public entry point for Cue-Tag-Content memory. |
| [`ReconstructiveMemoryConfig`](ReconstructiveMemoryConfig.md) | interface | Configuration for {@link ReconstructiveMemory}. |
| [`RecordCoverageInput`](RecordCoverageInput.md) | interface | Input of {@link BoundaryRecorder.record}. |
| [`RecordOutcomeInput`](RecordOutcomeInput.md) | interface | Input shape for `recordOutcome`. Subset of `ToolCallOutcome` — timestamp is manager-managed. |
| [`recoverPublishedTree`](recoverPublishedTree.md) | function | Recover from an interrupted publish and sweep its leftovers. |
| [`RecursiveLearner`](RecursiveLearner.md) | class | Resumable recursive learner. Each public call loads the run from its trace, advances it, and saves it under a per-trace lock, so calls for o |
| [`RecursiveLearnerOptions`](RecursiveLearnerOptions.md) | interface | Dependencies and settings of a {@link RecursiveLearner}. |
| [`RecursivePhase`](RecursivePhase.md) | type | Phases of the recursive state machine. `merge` is persisted while a merge runs. |
| [`RecursiveStartOptions`](RecursiveStartOptions.md) | type | Input of {@link RecursiveLearner.start} and {@link RecursiveLearner.learn}. |
| [`RecursiveState`](RecursiveState.md) | interface | Persisted run record of a recursive learner. |
| [`RedundancyGroup`](RedundancyGroup.md) | interface | Group of entities that `findRedundancies` treats as duplicates of each other. |
| [`REFINER_PROMPT_TEMPLATE`](REFINER_PROMPT_TEMPLATE.md) | const | Paper refiner prompt (self-evolution). |
| [`ReflectChild`](ReflectChild.md) | interface | One child's outcome, as the reflector reads it. |
| [`ReflectDecision`](ReflectDecision.md) | interface | Outcome of {@link RecursiveLearner.reflect}. |
| [`ReflectInput`](ReflectInput.md) | interface | Input of {@link LearningReflector.reflect}. |
| [`ReflectionEntityOptions`](ReflectionEntityOptions.md) | interface | Entity-level options that `create` applies to the reflection entity it writes. |
| [`ReflectionInput`](ReflectionInput.md) | interface | Input for `AgentReflectionManager.create`. The manager validates the evidence, summary and confidence before it writes the reflection. |
| [`ReflectionMemoryManager`](ReflectionMemoryManager.md) | class | Writes, reads, lists and archives reflection entities. |
| [`ReflectionMemoryManagerConfig`](ReflectionMemoryManagerConfig.md) | interface | Configuration for `AgentReflectionManager`. |
| [`ReflectionStage`](ReflectionStage.md) | class | Pipeline stage that produces `ReflectionEntity` records from candidate episodic memories. Mirrors `ProspectivePromotionStage`'s self-suffici |
| [`ReflectionStageConfig`](ReflectionStageConfig.md) | interface | Configuration for `ReflectionStage`. |
| [`ReflectResult`](ReflectResult.md) | interface | Result of {@link LearningReflector.reflect}. |
| [`ReinforcementOptions`](ReinforcementOptions.md) | interface | Options for reinforcing a memory. |
| [`RejectDecisionResult`](RejectDecisionResult.md) | type | Discriminated return from `reject()`. |
| [`RelationAnalyzeOptions`](RelationAnalyzeOptions.md) | interface | Options for `analyze()`. |
| [`RelationConsolidateOptions`](RelationConsolidateOptions.md) | interface | Options for `consolidate()`. |
| [`RelationConsolidationReport`](RelationConsolidationReport.md) | interface | Dry-run report across all three tiers. |
| [`RelationConsolidationResult`](RelationConsolidationResult.md) | interface | `consolidate()` result — the report plus what was actually applied. |
| [`RelationConsolidationStage`](RelationConsolidationStage.md) | class | `PipelineStage` wrapper for `RelationConsolidator`. Report-only by default: emits one `[info]`-prefixed entry per finding on `StageResult.er |
| [`RelationConsolidationStageConfig`](RelationConsolidationStageConfig.md) | interface | Configuration for `RelationConsolidationStage`. |
| [`RelationConsolidator`](RelationConsolidator.md) | class | Three-tier relation janitor. See module doc for tier semantics. |
| [`RelationConsolidatorEntityOps`](RelationConsolidatorEntityOps.md) | interface | Structural subset of `EntityManager` used to enumerate the graph for tier 1/2 scans. Optional — without it, only tier 3 (which derives its s |
| [`RelationConsolidatorOptions`](RelationConsolidatorOptions.md) | interface | Constructor options for `RelationConsolidator`. |
| [`RelationConsolidatorRelationOps`](RelationConsolidatorRelationOps.md) | interface | Structural subset of `RelationManager` consumed by the consolidator. Any object with these three methods works (real manager or test fake). |
| [`RelationConsolidatorThresholds`](RelationConsolidatorThresholds.md) | interface | Threshold knobs for `RelationConsolidator`. |
| [`RelationEmbeddingProvider`](RelationEmbeddingProvider.md) | interface | Structural subset of `EmbeddingService` (mirrors how `SemanticSearch` consumes it). A full `EmbeddingService` is assignable; so is any objec |
| [`relationKey`](relationKey.md) | function | Stable identity key for a relation: `"<from>\|<relationType>\|<to>"`. |
| [`RelationVerdict`](RelationVerdict.md) | interface | Structured verdict for one validated relation (tier 3). |
| [`RelevanceOptions`](RelevanceOptions.md) | interface | Options for `getRelevantForSession`: evidence names to match, a confidence floor and a result limit. |
| [`removeBestEffort`](removeBestEffort.md) | function | `fs.rm -rf` that ignores failures (EBUSY on Windows, already gone, ...). |
| [`renderInstructionItems`](renderInstructionItems.md) | function | Markdown rendering of instruction items: one `### heading` block per item. |
| [`renderSkillSection`](renderSkillSection.md) | function | Render one skill as a `###` heading and a fenced Markdown block. |
| [`ResolutionResult`](ResolutionResult.md) | interface | Result of conflict resolution. |
| [`resolveRoleProfile`](resolveRoleProfile.md) | function | Resolve a role profile from an AgentType. |
| [`ResourcePermissionOverrides`](ResourcePermissionOverrides.md) | type | Per-resource-type override layered on top of the base matrix. |
| [`ResourceType`](ResourceType.md) | type | Resource types that can be permission-checked. |
| [`retire`](retire.md) | function | Archive a guarded-edit version and record that it was retired after a task. |
| [`RetrievalContext`](RetrievalContext.md) | interface | Caller-supplied context for a retrieval decision. |
| [`RetrievalDecision`](RetrievalDecision.md) | interface | Output of `shouldRetrieve`. |
| [`RetrievalRound`](RetrievalRound.md) | interface | Per-round trace for debugging / introspection. |
| [`RetrieveContextOptions`](RetrieveContextOptions.md) | interface | Options for `retrieveForContext`. The fields select the memory tiers to read, filter by session, task or keywords, and limit the token budge |
| [`RevisionMerger`](RevisionMerger.md) | class | Merges child knowledge revisions (spec RS-20). |
| [`RevisionMergerDeps`](RevisionMergerDeps.md) | interface | Dependencies of {@link RevisionMerger }. |
| [`RevisionMergeResult`](RevisionMergeResult.md) | interface | Result of {@link RevisionMerger.merge }. |
| [`RevisionValidator`](RevisionValidator.md) | class | Validates revisions against a scratch copy of `K` (spec RS-17). |
| [`RewriteResult`](RewriteResult.md) | interface | Result of a query rewrite. |
| [`Role`](Role.md) | type | Built-in roles. Free-form strings are also accepted by `RoleAssignmentStore` so callers can define domain-specific roles. |
| [`RoleAssignment`](RoleAssignment.md) | interface | Single role grant for one agent. Optional `resourceType` narrows the grant to only that type (omit to apply to all resource types). Optional |
| [`RoleAssignmentStore`](RoleAssignmentStore.md) | class | Registry of agent role assignments. |
| [`RoleAssignmentStoreOptions`](RoleAssignmentStoreOptions.md) | interface | Options for {@link RoleAssignmentStore}. |
| [`RollbackResult`](RollbackResult.md) | type | Result of {@link KnowledgeRepository.rollbackTo}. |
| [`RubricAudit`](RubricAudit.md) | class | Class wrapper over {@link auditRubrics} with default options, for symmetry with the other manager classes. |
| [`RubricAuditOptions`](RubricAuditOptions.md) | interface | Options for {@link auditRubrics}. |
| [`RubricIssue`](RubricIssue.md) | interface | One rubric defect for human review. |
| [`RubricIssueKind`](RubricIssueKind.md) | type | Kind of rubric defect reported by {@link auditRubrics}. |
| [`RubricJudge`](RubricJudge.md) | interface | Judge of one answer against a task's rubric. |
| [`Rule`](Rule.md) | interface | Condition-action rule that `extractFromContrastivePairs` derives from successful and failed trajectories. |
| [`RuleEvaluator`](RuleEvaluator.md) | class | Evaluates rule conditions against entities. |
| [`runAll`](runAll.md) | function | Run `fn` over `items` with at most `concurrency` calls in flight. |
| [`RunAllOptions`](RunAllOptions.md) | interface | Options for `runAll` and `runAllWithStats`. |
| [`runAllWithStats`](runAllWithStats.md) | function | Same as `runAll`, also returning the run's counters. |
| [`RunResult`](RunResult.md) | type | Per-item outcome of `runAll`. |
| [`safeApplyOp`](safeApplyOp.md) | function | {@link applyOp} that never throws: an exception from a malformed op becomes its rejection reason, so `applyRevision` keeps its never-throws  |
| [`SalienceEngine`](SalienceEngine.md) | class | Calculates multi-factor salience scores for memories. |
| [`ScheduleOptions`](ScheduleOptions.md) | interface | Options shared across all `schedule*` methods. |
| [`ScoreOptions`](ScoreOptions.md) | interface | Optional text that `score` compares with the new content to measure token overlap. |
| [`SearchFunction`](SearchFunction.md) | type | Search function type for flexibility in search implementation. |
| [`SearchHit`](SearchHit.md) | interface | One ranked search result. |
| [`SearchOptions`](SearchOptions.md) | interface | Options for {@link InteractionLog.search }. |
| [`SelectOptions`](SelectOptions.md) | interface | Options for {@link InteractionLog.select }. |
| [`SelectResult`](SelectResult.md) | interface | Excerpt returned by {@link InteractionLog.select }. |
| [`SemanticDuplicateGroup`](SemanticDuplicateGroup.md) | interface | A same-pair cluster of semantically equivalent relations (tier 2). |
| [`SemanticSimilarityProvider`](SemanticSimilarityProvider.md) | interface | Structural view of `SemanticSearch` used for the optional blended search. Only `calculateSimilarity` is needed. |
| [`serializeFullGraph`](serializeFullGraph.md) | function | Writes all nodes and edges of a graph as prompt text, in a stable sorted order. |
| [`serializeGraphJson`](serializeGraphJson.md) | function | Writes the nodes and edges of a graph as canonical JSON with sorted keys. |
| [`serializeLocalContext`](serializeLocalContext.md) | function | Writes the active node and its nearby transitions as prompt text. |
| [`serializeRejections`](serializeRejections.md) | function | Serialize rejection memory for `{rejected_block}` (feature plan 9.8). |
| [`serializeSkillMarkdown`](serializeSkillMarkdown.md) | function | Serialize a skill to SKILL.md text using the subset grammar. Empty optional lists and absent lineage are omitted. `extra` is not written. |
| [`SESSION_CHECKPOINT_ENTITY_TYPE`](SESSION_CHECKPOINT_ENTITY_TYPE.md) | const | Entity type for decomposed checkpoint entities. |
| [`SessionCheckpointData`](SessionCheckpointData.md) | interface | Data captured in a session checkpoint. |
| [`SessionCheckpointManager`](SessionCheckpointManager.md) | class | Manages session checkpoints for crash recovery and sleep/wake. |
| [`SessionConfig`](SessionConfig.md) | interface | Configuration for SessionManager. |
| [`SessionHistoryOptions`](SessionHistoryOptions.md) | interface | Options for querying session history. |
| [`SessionManager`](SessionManager.md) | class | Manages session lifecycle for conversations and tasks. |
| [`SessionMemoryFilter`](SessionMemoryFilter.md) | interface | Filter options for session memory queries. |
| [`SessionQueryBuilder`](SessionQueryBuilder.md) | class | Builds session-scoped queries with fluent API. |
| [`SessionSearchOptions`](SessionSearchOptions.md) | interface | Session search options for filtering results. |
| [`shortId`](shortId.md) | function | Eight hex characters drawn from a random UUID. |
| [`SKILL_FRONT_MATTER_KEYS`](SKILL_FRONT_MATTER_KEYS.md) | const | Keys the subset grammar accepts in front matter, in write order. |
| [`SKILL_KIND_VALUES`](SKILL_KIND_VALUES.md) | const | Accepted `SkillRecord.kind` values. |
| [`SKILL_MARKER_FILE`](SKILL_MARKER_FILE.md) | const | Name of the change marker written at the root of a published tree. |
| [`skillContentHash`](skillContentHash.md) | function | Stable SHA-256 of a skill's serialized file text. Used as the publish and import baseline. |
| [`SkillContextOptions`](SkillContextOptions.md) | interface | Options for {@link SkillManager.loadForContext}. |
| [`skillDedupHash`](skillDedupHash.md) | function | Dedup hash of a skill: SHA-256 of `name + '\0' + body`. The separator keeps `('ab', 'c')` and `('a', 'bc')` apart. |
| [`SkillListOptions`](SkillListOptions.md) | interface | Filters for {@link SkillManager.list}. |
| [`SkillManager`](SkillManager.md) | class | Skill registry facade over graph storage. |
| [`SkillManagerLike`](SkillManagerLike.md) | interface | Structural view of the RS-2 `SkillManager` API (only `match` is called; the rest is declared for an explicit contract). |
| [`SkillMatch`](SkillMatch.md) | interface | Result of {@link SkillManager.match}. |
| [`SkillMatchLike`](SkillMatchLike.md) | interface | A skill retrieved for a task, as returned by `SkillManager.match`. |
| [`SkillMatchOptions`](SkillMatchOptions.md) | interface | Options for {@link SkillManager.match}. |
| [`skillNameFor`](skillNameFor.md) | function | Skill name for a corpus label (at most 80 characters). |
| [`skillObservations`](skillObservations.md) | function | Searchable observations for a skill entity (name, kind, scope, description). |
| [`SkillOutcome`](SkillOutcome.md) | type | Outcome kinds recorded by {@link SkillManager.recordOutcome}. |
| [`SkillOutcomeResult`](SkillOutcomeResult.md) | type | Result of {@link SkillManager.recordOutcome}. |
| [`SkillParseFailure`](SkillParseFailure.md) | interface | Failed parse: the first construct the parser cannot accept. |
| [`SkillParseResult`](SkillParseResult.md) | type | Result of {@link parseSkillMarkdown}. |
| [`SkillPatch`](SkillPatch.md) | type | Mutable fields accepted by {@link SkillManager.update}. |
| [`SkillPublisher`](SkillPublisher.md) | class | Publishes and imports the SKILL.md tree for a storage. Directories are confined to the publisher's root: `..`, absolute paths outside the ro |
| [`SkillPublishMarker`](SkillPublishMarker.md) | interface | Contents of {@link SKILL_MARKER_FILE}. |
| [`SkillRetireResult`](SkillRetireResult.md) | type | Result of {@link SkillManager.retire}. |
| [`SkillSimilarityProvider`](SkillSimilarityProvider.md) | interface | Minimal similarity surface used for the semantic half of `match`. `SemanticSearch.calculateSimilarity` satisfies it. |
| [`SkillUpdateResult`](SkillUpdateResult.md) | type | Result of {@link SkillManager.update}. |
| [`slugify`](slugify.md) | function | Lower-case ASCII slug (at most 40 characters, never empty). |
| [`SNAPSHOTS_RELATION`](SNAPSHOTS_RELATION.md) | const | Relation type: checkpoint —snapshots→ working-memory entity. |
| [`Solver`](Solver.md) | type | Solver: produces an answer for one task. |
| [`sourceEntityName`](sourceEntityName.md) | function | Name of the `source` entity a leaf points at. |
| [`SpilloverResult`](SpilloverResult.md) | interface | Spillover tracking result. |
| [`split`](split.md) | function | Partition tasks with a named strategy. |
| [`SplitContext`](SplitContext.md) | interface | Optional evidence a split strategy may consult. |
| [`SplitFn`](SplitFn.md) | type | Split function used for each round (the 5A strategies by default). |
| [`SQLiteBackend`](SQLiteBackend.md) | class | Durable `IMemoryBackend` that stores turns as graph entities through `MemoryEngine`. |
| [`SQLiteBackendOptions`](SQLiteBackendOptions.md) | interface | Options for `SQLiteBackend`. |
| [`SqliteProceduralGraphBacking`](SqliteProceduralGraphBacking.md) | class | Procedural Graph backing that stores state in dedicated `pg_*` SQLite tables. |
| [`StageResult`](StageResult.md) | interface | Result from a single pipeline stage. |
| [`StartSessionOptions`](StartSessionOptions.md) | interface | Options for starting a new session. |
| [`StepRequest`](StepRequest.md) | type | One unit of external work requested from a harness by a resumable learner (spec RS-18). `done` carries the final result; `solve` and `judge` |
| [`StepSequencer`](StepSequencer.md) | class | Tracks the position in the steps of one procedure. |
| [`stratifiedSplit`](stratifiedSplit.md) | function | Split tasks into train and test sets, stratified and reproducible for a seed. |
| [`StratifiedSplitOptions`](StratifiedSplitOptions.md) | interface | Options for {@link stratifiedSplit}. |
| [`StratifiedSplitResult`](StratifiedSplitResult.md) | interface | Result of {@link stratifiedSplit}. |
| [`SubagentHandler`](SubagentHandler.md) | type | Handler for one subagent kind, used by `InProcessSubagentRunner`. |
| [`SubagentRunner`](SubagentRunner.md) | interface | Runs subagent tasks, possibly in another process. |
| [`SubagentTask`](SubagentTask.md) | interface | Work unit handed to a subagent runner. |
| [`SubsetRecord`](SubsetRecord.md) | interface | One subset of a round's split, as stored in the state. |
| [`SuggestToolOptions`](SuggestToolOptions.md) | interface | Options for `suggestTool`. |
| [`SummarizationConfig`](SummarizationConfig.md) | interface | Configuration for SummarizationService. |
| [`SummarizationService`](SummarizationService.md) | class | Service for summarizing text using LLM or fallback algorithms. |
| [`SummarizationServiceOptions`](SummarizationServiceOptions.md) | interface | Options for SummarizationService (kept apart from SummarizationConfig). |
| [`summarizeCoverage`](summarizeCoverage.md) | function | One line per region, absent regions first, then partial, then present (alphabetical within a status). Lines beyond the token budget are drop |
| [`SupersedeDecisionResult`](SupersedeDecisionResult.md) | type | Discriminated return from `supersede()`. - `'illegal-transition'`: target is not in `accepted` state. - `'not-found'`: either target or repl |
| [`SynthesisResult`](SynthesisResult.md) | interface | Result of a collaborative synthesis operation. |
| [`TARGETED_RELATION`](TARGETED_RELATION.md) | const | `<event> —targeted→ <target>`. |
| [`TaskSourceLike`](TaskSourceLike.md) | interface | Source shape the generator reads (metadata drives enumerate tasks). |
| [`TaskSubset`](TaskSubset.md) | interface | One subset of a partition. |
| [`TimelineOptions`](TimelineOptions.md) | interface | Options for timeline queries. |
| [`tokenTail`](tokenTail.md) | function | Keep the final `maxTokens` tokens of `text`, order preserved. Input that already encodes to `maxTokens` tokens or fewer is returned unchange |
| [`ToolAffordanceManager`](ToolAffordanceManager.md) | class | Records rolling outcome statistics for each tool and suggests tools for a task hint. |
| [`ToolAffordanceManagerConfig`](ToolAffordanceManagerConfig.md) | interface | Configuration for `ToolAffordanceManager`. |
| [`ToolAffordanceStats`](ToolAffordanceStats.md) | interface | Flat stats shape returned by `rollingStats`. Snake-case mirrors the catalog. |
| [`ToolCallEvent`](ToolCallEvent.md) | type | Names of the events that `ToolCallObserver.events` emits. |
| [`ToolCallObserver`](ToolCallObserver.md) | class | Times tool calls and records their outcomes in `ToolAffordanceManager`. |
| [`toolCatalogHash`](toolCatalogHash.md) | function | SHA-256 of the canonical JSON of the sorted unique tool names. |
| [`ToolSuggestion`](ToolSuggestion.md) | interface | A single ranked suggestion from `suggestTool`. |
| [`TOPIC_SUMMARIZES`](TOPIC_SUMMARIZES.md) | const | Relation type connecting a topic entity to one of its episodes. |
| [`TraceTree`](TraceTree.md) | interface | A trace with its child traces, as rebuilt by {@link LearningTrace.load}. |
| [`Trajectory`](Trajectory.md) | interface | One recorded attempt at a task: its observations, actions, outcome and context. |
| [`TrajectoryCluster`](TrajectoryCluster.md) | interface | Group of similar trajectories that `clusterTrajectories` returns. |
| [`TrajectoryCompressor`](TrajectoryCompressor.md) | class | Compresses observation histories and merges redundant entities. |
| [`TrajectoryCompressorConfig`](TrajectoryCompressorConfig.md) | interface | Configuration for `TrajectoryCompressor`. |
| [`TrajectoryMergeStrategy`](TrajectoryMergeStrategy.md) | type | Named `TrajectoryMergeStrategy` to avoid collision with the existing `MergeStrategy` re-exported under `src/features/`. |
| [`validateConfig`](validateConfig.md) | function | Validate configuration values. Throws on invalid ranges. |
| [`ValidateOptions`](ValidateOptions.md) | interface | Options for {@link RevisionValidator.validate}. |
| [`validateSnapshot`](validateSnapshot.md) | function | Validate a snapshot. Accepts an already-built {@link ProceduralGraph} so callers that hold one (candidate preparation, the manager) do not p |
| [`ValidationPlan`](ValidationPlan.md) | interface | What to solve and judge for one validation, with the scratch knowledge for each task. |
| [`ValidationPlanOptions`](ValidationPlanOptions.md) | interface | Inputs shared by planning and validation. |
| [`ValidationPlanResult`](ValidationPlanResult.md) | type | Result of {@link planValidation}. A rejected plan means the revision does not apply. |
| [`ValidationVerdictResult`](ValidationVerdictResult.md) | interface | Outcome of validating one revision. |
| [`VisibilityResolver`](VisibilityResolver.md) | class | Determines whether a requesting agent may access a given memory. |
| [`WakeUpOptions`](WakeUpOptions.md) | interface | Options for the wakeUp method. |
| [`WakeUpResult`](WakeUpResult.md) | interface | Result from the wakeUp method. |
| [`WeightedTurn`](WeightedTurn.md) | interface | Result row returned by `get_weighted`: a turn plus its decay-weighted score. |
| [`withDataHandlingNote`](withDataHandlingNote.md) | function | Append {@link DATA_HANDLING_NOTE} unless paper-compatible mode is on. |
| [`WORK_THREAD_ENTITY_TYPE`](WORK_THREAD_ENTITY_TYPE.md) | const | Entity type for work thread entities |
| [`workFrom`](workFrom.md) | function | Working copy of the live payload. |
| [`WorkingMemoryConfig`](WorkingMemoryConfig.md) | interface | Configuration for WorkingMemoryManager. |
| [`WorkingMemoryManager`](WorkingMemoryManager.md) | class | Manages session-scoped working memories with TTL expiration. |
| [`WorkState`](WorkState.md) | interface | Mutable working copy of `K` used while a revision is validated. |
| [`WorkThread`](WorkThread.md) | interface | Represents a unit of work that can be assigned, tracked, and coordinated. |
| [`WorkThreadFilter`](WorkThreadFilter.md) | interface | Filter criteria for listing work threads. |
| [`WorkThreadManager`](WorkThreadManager.md) | class | Manages work thread lifecycle and coordination. |
| [`WorkThreadStatus`](WorkThreadStatus.md) | type | Valid statuses for a work thread. - open: Available for claiming - active: Currently being worked on - blocked: Waiting on other threads - d |
| [`WorldModelManager`](WorldModelManager.md) | class | Gives a world-state view over existing services. |
| [`WorldModelManagerOptions`](WorldModelManagerOptions.md) | interface | Options for {@link WorldModelManager}. |
| [`WorldStateChange`](WorldStateChange.md) | interface | Diff between two snapshots. |
| [`WorldStateEntity`](WorldStateEntity.md) | interface | Snapshot of one entity's state — only the fields that drive change detection. |
| [`WorldStateSnapshot`](WorldStateSnapshot.md) | class | Immutable set of entity states at one time, indexed by entity name. |
| [`WriteNotesInput`](WriteNotesInput.md) | interface | Input of {@link ExplorationNotes.write}. |
| [`YamlModuleLike`](YamlModuleLike.md) | interface | Minimal surface of the optional `yaml` package this module uses. |

<!-- END GENERATED -->
