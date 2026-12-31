[MemoryJS Reference](../../index.md) / [agent](index.md) / RelationConsolidatorOptions

# RelationConsolidatorOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/RelationConsolidator.ts:96`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RelationConsolidator.ts#L96)

**Usage**

```ts
interface RelationConsolidatorOptions
```

Constructor options for `RelationConsolidator`.

## Import

```ts
import type { RelationConsolidatorOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RelationConsolidatorOptions
```

## Public Members

<a id="member-embedding"></a>
- `embedding?: RelationEmbeddingProvider` — Embedding provider enabling tier 2. Omitted = tier 2 skipped silently.
<a id="member-llm"></a>
- `llm?: LLMProvider` — LLM provider enabling tier 3. Omitted = tier 3 skipped silently.
<a id="member-thresholds"></a>
- `thresholds?: RelationConsolidatorThresholds` — *Unverified: no doc comment*
<a id="member-maxgroups"></a>
- `maxGroups?: number` — Circuit breaker: max `(from, to)` groups analyzed per run. Default 100.
<a id="member-maxllmbatch"></a>
- `maxLlmBatch?: number` — Circuit breaker: max new relations sent to the LLM tier. Default 50.
<a id="member-maxneighborhoodrelations"></a>
- `maxNeighborhoodRelations?: number` — Cap on neighborhood relations serialized into the tier-3 prompt. Default 200.

## See Also

[`ConsolidationFeedback`](ConsolidationFeedback.md) · [`ExactDuplicateGroup`](ExactDuplicateGroup.md) · [`InverseDuplicatePair`](InverseDuplicatePair.md) · [`normalizeRelationType`](normalizeRelationType.md) · [`RelationAnalyzeOptions`](RelationAnalyzeOptions.md) · [`RelationConsolidateOptions`](RelationConsolidateOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RelationConsolidator.ts#L96`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RelationConsolidator.ts#L96)

<!-- END GENERATED -->
