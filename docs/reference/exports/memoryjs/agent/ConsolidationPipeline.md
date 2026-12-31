[MemoryJS Reference](../../index.md) / [agent](index.md) / ConsolidationPipeline

# ConsolidationPipeline

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ConsolidationPipeline.ts:140`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ConsolidationPipeline.ts#L140)

**Usage**

```ts
new ConsolidationPipeline(storage, workingMemory, decayEngine, config)
```

Orchestrates memory consolidation from working to long-term storage.

## Import

```ts
import { ConsolidationPipeline } from '@danielsimonjr/memoryjs';
```

## Details

- ConsolidationPipeline is the central coordinator for transforming working memories into long-term storage. It evaluates promotion criteria, runs through pluggable pipeline stages, and tracks results across all operations.

## TypeScript Signatures

```ts
class ConsolidationPipeline
new ConsolidationPipeline(storage: IGraphStorage, workingMemory: WorkingMemoryManager, decayEngine: DecayEngine, config?: ConsolidationPipelineConfig): ConsolidationPipeline
```

## Public Members

<a id="member-registerstage"></a>
- `registerStage(stage: PipelineStage): void` — Register a pipeline stage.  Stages are executed in registration order during consolidation. Each stage can transform entities and report results.
<a id="member-getstages"></a>
- `getStages(): readonly PipelineStage[]` — Get registered pipeline stages.
<a id="member-clearstages"></a>
- `clearStages(): void` — Clear all registered stages.
<a id="member-consolidatesession"></a>
- `consolidateSession(sessionId: string, options?: ConsolidateOptions): Promise<ConsolidationResult>` — Consolidate all memories from a session.  Processes all working memories for the session, evaluates them against promotion criteria, runs through pipeline stages, and promotes eligible memories to long-term storage.
<a id="member-promotememory"></a>
- `promoteMemory(entityName: string, targetType: MemoryType): Promise<AgentEntity>` — Promote a working memory to long-term storage.  Updates the memory type, clears working memory fields, sets promotion metadata, and reinforces against decay.
<a id="member-promotememories"></a>
- `promoteMemories(entityNames: readonly string[], targetType: MemoryType): Promise<{ promoted: AgentEntity[]; errors: Array<{ entityName: string; error: string; }>; }>` — Promote many working memories. Each name is validated and reported on its own: one failing name never blocks the others.  With delta-capable storage, every promotion (fields plus reinforcement) is written in one `updateEntities` call, and access tracking is batched. If the batch write throws, each name is re-read: those already at the target type count as promoted; the rest fall back to `promoteMemory` one at a time. A failure of the access-tracking step after a successful write keeps the names in `promoted` and adds a "Promoted, but access tracking failed" entry to `errors`. Without delta primitives every name goes through `promoteMemory`.
<a id="member-consolidatesessions"></a>
- `consolidateSessions(sessionIds: string[], options?: ConsolidateOptions): Promise<ConsolidationResult>` — Consolidate multiple sessions.
<a id="member-getpromotioncandidates"></a>
- `getPromotionCandidates(sessionId: string, options?: Pick<ConsolidateOptions, "minConfidence" | "minConfirmations">): Promise<AgentEntity[]>` — Get promotion candidates from a session without promoting them.
<a id="member-ispromotioneligible"></a>
- `isPromotionEligible(entityName: string, options?: Pick<ConsolidateOptions, "minConfidence" | "minConfirmations">): boolean` — Check if an entity is eligible for promotion.   On a storage that cannot load synchronously (JSONL segment mode, a file read by mmap) and has not loaded yet, this method throws `StorageNotLoadedError`: call `await storage.ensureLoaded()` first.
<a id="member-summarizeobservations"></a>
- `summarizeObservations(entity: AgentEntity, threshold?: number): Promise<SummarizationResult>` — Summarize similar observations in an entity.  Groups observations by similarity and creates summaries for each group. Single-observation groups are preserved unchanged.
<a id="member-applysummarizationtoentity"></a>
- `applySummarizationToEntity(entityName: string, threshold?: number): Promise<SummarizationResult>` — Apply summarization to entity and update storage.
<a id="member-calculatesimilarity"></a>
- `calculateSimilarity(text1: string, text2: string): number` — Calculate similarity between two texts.
<a id="member-getsummarizationservice"></a>
- `getSummarizationService(): SummarizationService` — Get the summarization service for advanced operations.
<a id="member-extractpatterns"></a>
- `extractPatterns(entityType: string, minOccurrences?: number): Promise<PatternResult[]>` — Extract recurring patterns from observations across entities.  Analyzes observations in entities of the specified type to identify common templates with variable slots. Useful for discovering generalizations that can be converted to semantic memory.
<a id="member-createsemanticfrompattern"></a>
- `createSemanticFromPattern(pattern: PatternResult, sourceEntityNames: string[]): Promise<AgentEntity>` — Create a semantic memory entity from a detected pattern.  Converts a pattern template into a semantic memory that represents the generalization, with relations to source entities.
<a id="member-extractandcreatesemanticpatterns"></a>
- `extractAndCreateSemanticPatterns(entityType: string, minOccurrences?: number, minConfidence?: number): Promise<AgentEntity[]>` — Extract patterns and create semantic memories for significant ones.  Combines pattern extraction and semantic memory creation in one operation.
<a id="member-getpatterndetector"></a>
- `getPatternDetector(): PatternDetector` — Get the pattern detector for advanced operations.
<a id="member-mergememories"></a>
- `mergeMemories(entityNames: string[], strategy: MemoryMergeStrategy): Promise<MergeResult>` — Merge multiple entities into one using the specified strategy.  Strategies: - newest: Keep the most recently modified entity - strongest: Keep entity with highest confidence * confirmations - merge_observations: Combine all observations into first entity
<a id="member-findduplicates"></a>
- `findDuplicates(threshold?: number): Promise<DuplicatePair[]>` — Find potential duplicate entities based on similarity.
<a id="member-automergeduplicates"></a>
- `autoMergeDuplicates(threshold?: number, strategy?: MemoryMergeStrategy): Promise<MergeResult[]>` — Auto-merge duplicates above threshold.
<a id="member-getmergehistory"></a>
- `getMergeHistory(entityName: string): Promise<Entity[]>` — Get merge history for an entity.
<a id="member-getconfig"></a>
- `getConfig(): Readonly<Required<ConsolidationPipelineConfig>>` — Get current configuration.
<a id="member-addrule"></a>
- `addRule(rule: ConsolidationRule): void` — Add a consolidation rule.
<a id="member-removerule"></a>
- `removeRule(name: string): boolean` — Remove a rule by name.
<a id="member-getrules"></a>
- `getRules(): readonly ConsolidationRule[]` — Get all registered rules.
<a id="member-clearrules"></a>
- `clearRules(): void` — Clear all rules.
<a id="member-getruleevaluator"></a>
- `getRuleEvaluator(): RuleEvaluator` — Get the RuleEvaluator instance.
<a id="member-runautoconsolidation"></a>
- `runAutoConsolidation(trigger: ConsolidationTrigger): Promise<ConsolidationResult>` — Run automatic consolidation based on configured rules.  Processes all rules matching the given trigger and executes actions for entities that meet the rule conditions.
<a id="member-triggermanualconsolidation"></a>
- `triggerManualConsolidation(): Promise<ConsolidationResult>` — Manually trigger consolidation.  Convenience method for triggering consolidation without a specific event.

## Examples

**In[1]:=**
```ts
const pipeline = new ConsolidationPipeline(storage, wmm, decay);

// Consolidate all memories from a session
const result = await pipeline.consolidateSession('session_123');
console.log(`Promoted ${result.memoriesPromoted} memories`);

// Promote a specific memory
const promoted = await pipeline.promoteMemory('memory_abc', 'semantic');

// Register custom pipeline stage
pipeline.registerStage({
  name: 'custom_stage',
  async process(entities, options) {
    // Custom processing logic
    return { processed: entities.length, transformed: 0, errors: [] };
  }
});
```
*Not executed during generation.*

## See Also

[`ConsolidationPipelineConfig`](ConsolidationPipelineConfig.md) · [`HeuristicExtractionStage`](HeuristicExtractionStage.md) · [`HeuristicExtractionStageConfig`](HeuristicExtractionStageConfig.md) · [`ObservationDedupReportStage`](ObservationDedupReportStage.md) · [`ObservationDedupReportStageConfig`](ObservationDedupReportStageConfig.md) · [`PipelineStage`](PipelineStage.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ConsolidationPipeline.ts#L140`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ConsolidationPipeline.ts#L140)

<!-- END GENERATED -->
