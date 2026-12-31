[MemoryJS Reference](../../index.md) / [agent](index.md) / SalienceEngine

# SalienceEngine

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/SalienceEngine.ts:78`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SalienceEngine.ts#L78)

**Usage**

```ts
new SalienceEngine(storage, accessTracker, decayEngine, config?)
```

Calculates multi-factor salience scores for memories.

## Import

```ts
import { SalienceEngine } from '@danielsimonjr/memoryjs';
```

## Details

- The SalienceEngine combines multiple signals to produce a single relevance score that accounts for both intrinsic memory importance and contextual relevance:
- Base importance (from DecayEngine effective importance)
- Recency boost (time since last access)
- Frequency boost (access count normalized)
- Context relevance (task/session/query matching)
- Novelty bonus (inversely related to recent access)

### TypeScript signatures

```ts
class SalienceEngine
new SalienceEngine(storage: IGraphStorage, accessTracker: AccessTracker, decayEngine: DecayEngine, config?: SalienceEngineConfig): SalienceEngine
```

## Public Members

<a id="member-calculatesalience"></a>
- `calculateSalience(entity: AgentEntity, context: SalienceContext): Promise<ScoredEntity>` — Calculate salience score for an entity in the given context. Combines multiple factors with configurable weights: - Base importance: DecayEngine effective importance normalized to 0-1 - Recency: Exponential decay from last access time - Frequency: Log-normalized access count relative to max - Context: Text similarity to current task/session/query - Novelty: Inverse of recency (rewards less recently accessed) - Connectivity: Relation degree normalized by max degree (opt-in, weight 0 by default)
<a id="member-rankentitiesbysalience"></a>
- `rankEntitiesBySalience(entities: AgentEntity[], context: SalienceContext): Promise<ScoredEntity[]>` — Rank multiple entities by salience score.
<a id="member-gettopsalient"></a>
- `getTopSalient(context: SalienceContext, limit?: number): Promise<ScoredEntity[]>` — Get top N entities by salience from storage.
<a id="member-calculatetaskrelevance"></a>
- `calculateTaskRelevance(entity: AgentEntity, taskDescription: string): number` — Calculate task relevance score. Uses TF-IDF similarity when enabled, falls back to keyword matching.
<a id="member-calculatesessionrelevance"></a>
- `calculateSessionRelevance(entity: AgentEntity, sessionId: string): number` — Calculate session relevance score. Applies configurable boost factor for session matches.
<a id="member-calculatequeryrelevance"></a>
- `calculateQueryRelevance(entity: AgentEntity, queryText: string): number` — Calculate query text relevance score. Uses TF-IDF similarity when enabled for semantic matching.
<a id="member-calculateintentrelevance"></a>
- `calculateIntentRelevance(entity: AgentEntity, userIntent: string): number` — Calculate user intent relevance score. Uses semantic similarity to match entity content against intent.
<a id="member-getconfig"></a>
- `getConfig(): Readonly<Required<SalienceEngineConfig>>` — Get current configuration.
<a id="member-getmostsalient"></a>
- `getMostSalient(context: SalienceContext, limit?: number): Promise<ScoredEntity[]>` — Get most salient entities using heap-based selection. More efficient than getTopSalient for large datasets with small limit. Time complexity: O(n log k) where n is total entities, k is limit.
<a id="member-calculateentitysimilarity"></a>
- `calculateEntitySimilarity(entity1: AgentEntity, entity2: AgentEntity): number` — Calculate similarity between two entities for diversity checking.

## Examples

**In[1]:=**
```ts
const engine = new SalienceEngine(storage, accessTracker, decayEngine);
const context: SalienceContext = { currentTask: 'booking', queryText: 'hotel' };
const scored = await engine.calculateSalience(entity, context);
console.log(`Salience: ${scored.salienceScore}`);
```
*Not executed during generation.*

## See Also

[`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md) · [`AccountantState`](AccountantState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SalienceEngine.ts#L78`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SalienceEngine.ts#L78)

<!-- END GENERATED -->
