[MemoryJS Reference](../../index.md) / [agent](index.md) / DefaultDistillationPolicy

# DefaultDistillationPolicy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/DistillationPolicy.ts:118`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DistillationPolicy.ts#L118)

**Usage**

```ts
new DefaultDistillationPolicy(freshnessManager?)
```

Default distillation policy using recency + term overlap + importance.

## Import

```ts
import { DefaultDistillationPolicy } from '@danielsimonjr/memoryjs';
```

## Details

- Scoring formula: distilledScore = (recencyScore * recencyWeight) + (termOverlapScore * relevanceWeight) + (normalizedImportance * importanceWeight)
- Additionally:
- Expired entities (via FreshnessManager) are always removed.
- Near-duplicate detection: entities whose names are very similar to a previously kept entity are removed.

### TypeScript signatures

```ts
class DefaultDistillationPolicy
new DefaultDistillationPolicy(freshnessManager?: FreshnessManager): DefaultDistillationPolicy
```

## Public Members

<a id="member-distill"></a>
- `distill(results: HybridSearchResult[], config: DistillationConfig): Promise<DistilledMemory[]>` — *Unverified: no doc comment*
<a id="member-scorerecency"></a>
- `scoreRecency(entity: Entity): number` — Score entity based on recency. Uses exponential decay with a 24-hour half-life. Returns 1.0 for just-created entities, approaching 0 for old ones.
<a id="member-scoretermoverlap"></a>
- `scoreTermOverlap(entity: Entity, keywords: string[]): number` — Score entity based on keyword/term overlap with query keywords. Uses Jaccard-style overlap on tokenised entity text.
<a id="member-scoreimportance"></a>
- `scoreImportance(entity: Entity): number` — Score entity based on its importance field (normalized to 0-1). Entities without an importance field get a neutral score of 0.5.

## Examples

**In[1]:=**
```ts
const policy = new DefaultDistillationPolicy();
const kept = await policy.distill(searchResults, {
  minScore: 0.3,
  queryKeywords: ['hotel', 'budget'],
  maxMemories: 20,
});
```
*Not executed during generation.*

## See Also

[`CompositeDistillationPolicy`](CompositeDistillationPolicy.md) · [`DistillationConfig`](DistillationConfig.md) · [`DistilledMemory`](DistilledMemory.md) · [`IDistillationPolicy`](IDistillationPolicy.md) · [`NoOpDistillationPolicy`](NoOpDistillationPolicy.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DistillationPolicy.ts#L118`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DistillationPolicy.ts#L118)

<!-- END GENERATED -->
