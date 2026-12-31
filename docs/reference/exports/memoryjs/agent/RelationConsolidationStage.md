[MemoryJS Reference](../../index.md) / [agent](index.md) / RelationConsolidationStage

# RelationConsolidationStage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/RelationConsolidator.ts:988`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RelationConsolidator.ts#L988)

**Usage**

```ts
new RelationConsolidationStage(consolidator, config)
```

`PipelineStage` wrapper for `RelationConsolidator`. Report-only by default: emits one `[info]`-prefixed entry per finding on `StageResult.errors` (the `[info]` prefix marks entries as non-fatal — aggregators that gate on `errors.length` should filter it out) and leaves the graph untouched. With `apply: true`, tier 1+2 merges are applied and `transformed` reports the number of merged relations created. Tier 3 stays report-only in both modes.

## Import

```ts
import { RelationConsolidationStage } from '@danielsimonjr/memoryjs';
```

## Details

- Not auto-registered on `ConsolidationPipeline` — construct and `registerStage()` explicitly:
- ```typescript pipeline.registerStage(new RelationConsolidationStage(consolidator)); ```

## TypeScript Signatures

```ts
class RelationConsolidationStage
new RelationConsolidationStage(consolidator: RelationConsolidator, config?: RelationConsolidationStageConfig): RelationConsolidationStage
```

## Public Members

<a id="member-name"></a>
- `readonly name: "relation-consolidation"` — Stage name for logging/debugging
<a id="member-process"></a>
- `process(_entities: AgentEntity[], _options: ConsolidateOptions): Promise<StageResult>` — Process entities through this stage

## See Also

[`ConsolidationFeedback`](ConsolidationFeedback.md) · [`ExactDuplicateGroup`](ExactDuplicateGroup.md) · [`InverseDuplicatePair`](InverseDuplicatePair.md) · [`normalizeRelationType`](normalizeRelationType.md) · [`RelationAnalyzeOptions`](RelationAnalyzeOptions.md) · [`RelationConsolidateOptions`](RelationConsolidateOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RelationConsolidator.ts#L988`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RelationConsolidator.ts#L988)

<!-- END GENERATED -->
