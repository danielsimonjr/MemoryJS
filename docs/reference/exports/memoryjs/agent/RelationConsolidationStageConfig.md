[MemoryJS Reference](../../index.md) / [agent](index.md) / RelationConsolidationStageConfig

# RelationConsolidationStageConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/RelationConsolidator.ts:961`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RelationConsolidator.ts#L961)

**Usage**

```ts
interface RelationConsolidationStageConfig
```

Configuration for `RelationConsolidationStage`.

## Import

```ts
import type { RelationConsolidationStageConfig } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RelationConsolidationStageConfig
```

## Public Members

<a id="member-apply"></a>
- `apply?: boolean` — When `true`, the stage applies tier 1+2 merges each run. Default `false` — report-only, mirroring `ObservationDedupReportStage`'s diagnostic style.
<a id="member-newrelations"></a>
- `newRelations?: Relation[]` — Optional batch of new relations forwarded to tier 3 each run.

## See Also

[`ConsolidationFeedback`](ConsolidationFeedback.md) · [`ExactDuplicateGroup`](ExactDuplicateGroup.md) · [`InverseDuplicatePair`](InverseDuplicatePair.md) · [`normalizeRelationType`](normalizeRelationType.md) · [`RelationAnalyzeOptions`](RelationAnalyzeOptions.md) · [`RelationConsolidateOptions`](RelationConsolidateOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RelationConsolidator.ts#L961`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RelationConsolidator.ts#L961)

<!-- END GENERATED -->
