[MemoryJS Reference](../../index.md) / [agent](index.md) / ContextWindowManager

# ContextWindowManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ContextWindowManager.ts:173`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ContextWindowManager.ts#L173)

**Usage**

```ts
new ContextWindowManager(storage, salienceEngine, config)
```

Manages memory retrieval within LLM token budget constraints.

## Import

```ts
import { ContextWindowManager } from '@danielsimonjr/memoryjs';
```

## Details

- The ContextWindowManager combines salience scoring with token estimation to select the most relevant memories that fit within a given token budget. It uses a greedy algorithm that maximizes total salience while respecting the budget constraint.

## TypeScript Signatures

```ts
class ContextWindowManager
new ContextWindowManager(storage: IGraphStorage, salienceEngine: SalienceEngine, config?: ContextWindowManagerConfig): ContextWindowManager
```

## Public Members

<a id="member-setdistillationpolicy"></a>
- `setDistillationPolicy(policy: IDistillationPolicy | undefined): void` — Set an optional distillation policy.  When set, `retrieveForContext` will apply the policy to the raw candidate entities (converted to synthetic HybridSearchResult objects) before salience scoring.  Only memories that survive distillation are scored and considered for the context window.
<a id="member-setevictionindex"></a>
- `setEvictionIndex(index?: EvictionIndex): void` — Set (or clear, with undefined) the eviction index that spillover records into.
<a id="member-getdistillationpolicy"></a>
- `getDistillationPolicy(): IDistillationPolicy | undefined` — Get the currently configured distillation policy.
<a id="member-sethybridsearch"></a>
- `setHybridSearch(search: Pick<HybridSearchManager, "search"> | undefined): void` — Set an optional hybrid search for query-ranked retrieval.  When set and `context.queryText` is non-blank, `retrieveForContext` orders the candidates by hybrid rank before the salience cut. Only entities that hybrid search returns enter the result, plus must-include entities. An entity with no lexical or semantic match drops out. If the search throws, retrieval logs a warning and uses the salience order. Without a set search, retrieval is unchanged.
<a id="member-setsummarizer"></a>
- `setSummarizer(summarizer: Pick<SummarizationService, "summarize"> | undefined): void` — Set an optional summarizer for the excluded memories.  When set and a retrieval passes `summarizeExcluded: true`, `retrieveForContext` summarizes the entities the budget or slot cut excluded. A failing summarizer logs a warning and leaves `excludedSummary` unset.
<a id="member-estimatetokens"></a>
- `estimateTokens(entity: AgentEntity): number` — Estimate token count for an entity.  Uses a simple heuristic: word count * multiplier (default 1.3). Includes name, entityType, and all observations.
<a id="member-estimatetotaltokens"></a>
- `estimateTotalTokens(entities: AgentEntity[]): number` — Estimate total tokens for multiple entities.
<a id="member-prioritize"></a>
- `prioritize(entities: AgentEntity[], budget: number, context?: SalienceContext, mustInclude?: string[], options?: PrioritizeOptions): Promise<{ selected: ScoredEntity[]; excluded: ExcludedEntity[]; }>` — Prioritize entities to fit within token budget.  Uses a greedy algorithm that selects entities by salience/token ratio to maximize total salience within the budget constraint.
<a id="member-retrieveforcontext"></a>
- `retrieveForContext(options: ContextRetrievalOptions): Promise<ContextPackage>` — Retrieve memories for context within token budget.
<a id="member-retrieveworkingmemory"></a>
- `retrieveWorkingMemory(sessionId: string | undefined, budget: number, context?: SalienceContext, graph?: ReadonlyKnowledgeGraph): Promise<{ entities: AgentEntity[]; tokens: number; }>` — Retrieve working memory entities for a session.
<a id="member-retrieveepisodicrecent"></a>
- `retrieveEpisodicRecent(budget: number, context?: SalienceContext, graph?: ReadonlyKnowledgeGraph): Promise<{ entities: AgentEntity[]; tokens: number; }>` — Retrieve recent episodic memories.
<a id="member-retrievesemanticrelevant"></a>
- `retrieveSemanticRelevant(budget: number, context?: SalienceContext, graph?: ReadonlyKnowledgeGraph): Promise<{ entities: AgentEntity[]; tokens: number; }>` — Retrieve semantically relevant memories.
<a id="member-retrievemustinclude"></a>
- `retrieveMustInclude(names: string[], budget: number): Promise<{ entities: AgentEntity[]; tokens: number; warnings: string[]; }>` — Retrieve must-include entities with budget warning.
<a id="member-retrievewithbudgetallocation"></a>
- `retrieveWithBudgetAllocation(options: ContextRetrievalOptions): Promise<ContextPackage>` — Retrieve memories with budget allocation across memory types.  Allocates budget percentages to each memory type: - Working: 30% (configurable) - Episodic: 30% (configurable) - Semantic: 40% (configurable)  Must-include entities are subtracted from total first.  `maxSlots` caps the combined result; must-include entities are never cut.  `sourceTokens` is a lower bound. Only low-salience and slot-limit exclusions are tracked here, because the per-type retrievals do not report their budget cuts.
<a id="member-handlespillover"></a>
- `handleSpillover(excluded: ExcludedEntity[], _context?: SalienceContext, pageSize?: number): SpilloverResult` — Handle spillover when content exceeds budget. Tracks excluded entities, generates suggestions, and provides pagination cursor.
<a id="member-retrievespilloverpage"></a>
- `retrieveSpilloverPage(cursor: string, budget: number, context?: SalienceContext): Promise<{ entities: AgentEntity[]; nextCursor?: string; tokens: number; }>` — Retrieve next page of spillover content.
<a id="member-enforcediversity"></a>
- `enforceDiversity(entities: ScoredEntity[], candidates: ScoredEntity[], _context?: SalienceContext): Promise<{ diversified: ScoredEntity[]; replaced: Array<{ original: AgentEntity; replacement: AgentEntity; }>; }>` — Enforce diversity in selected entities by detecting and replacing duplicates.
<a id="member-calculatediversityscore"></a>
- `calculateDiversityScore(entities: AgentEntity[]): number` — Calculate diversity score for a set of entities. Higher score means more diverse content.
<a id="member-getcontextprofilemanager"></a>
- `getContextProfileManager(): ContextProfileManager` — Get the context profile manager for registering custom profiles.
<a id="member-getconfig"></a>
- `getConfig(): Readonly<Required<ContextWindowManagerConfig>>` — Get current configuration.
<a id="member-wakeup"></a>
- `wakeUp(options?: WakeUpOptions): Promise<WakeUpResult>` — Generate compact wake-up context for LLM system prompts. L0 (~100 tokens): identity from ProfileManager static facts. L1 (~500 tokens): top entities by importance, formatted compactly.
<a id="member-compressforcontext"></a>
- `compressForContext(text: string, options?: { level?: CompressionLevel; }): ContextCompressionResult` — Compress text for token-efficient context loading. Finds repeated substrings, replaces with paragraph-sign codes, generates a legend. Inspired by the CTON compress-for-context tool.
<a id="member-compressentitiesforcontext"></a>
- `compressEntitiesForContext(entities: Entity[], options?: { level?: CompressionLevel; maxTokens?: number; }): ContextCompressionResult & { entityCount: number; }` — Compress entities for context loading. Formats entities as compact text, then applies compression. Sorted by importance descending.

## Examples

**In[1]:=**
```ts
const manager = new ContextWindowManager(storage, salienceEngine);
const result = await manager.retrieveForContext({
  maxTokens: 4000,
  context: { currentTask: 'booking' },
  includeWorkingMemory: true,
  mustInclude: ['user_preferences'],
});
console.log(`Retrieved ${result.memories.length} memories using ${result.totalTokens} tokens`);
```
*Not executed during generation.*

## See Also

[`PrioritizeOptions`](PrioritizeOptions.md) · [`SpilloverResult`](SpilloverResult.md) · [`WakeUpOptions`](WakeUpOptions.md) · [`WakeUpResult`](WakeUpResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ContextWindowManager.ts#L173`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ContextWindowManager.ts#L173)

<!-- END GENERATED -->
