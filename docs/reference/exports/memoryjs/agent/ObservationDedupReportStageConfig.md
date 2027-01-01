[MemoryJS Reference](../../index.md) / [agent](index.md) / ObservationDedupReportStageConfig

# ObservationDedupReportStageConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ConsolidationPipeline.ts:2105`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationPipeline.ts#L2105)

**Usage**

```ts
interface ObservationDedupReportStageConfig
```

Configuration for `ObservationDedupReportStage`.

## Import

```ts
import type { ObservationDedupReportStageConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ObservationDedupReportStageConfig
```

## Public Members

<a id="member-filter"></a>
- `filter?: ObservationDedupFilter` — Pass-through filter forwarded to `findDuplicateObservations`.
<a id="member-includejaccard"></a>
- `includeJaccard?: boolean` — When `true`, also run `findJaccardDuplicates` and report those groups. Default `false` — the exact tier is cheap; Jaccard is O(o²) and opt-in.

## See Also

[`ConsolidationPipeline`](ConsolidationPipeline.md) · [`ConsolidationPipelineConfig`](ConsolidationPipelineConfig.md) · [`HeuristicExtractionStage`](HeuristicExtractionStage.md) · [`HeuristicExtractionStageConfig`](HeuristicExtractionStageConfig.md) · [`ObservationDedupReportStage`](ObservationDedupReportStage.md) · [`PipelineStage`](PipelineStage.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ConsolidationPipeline.ts#L2105`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationPipeline.ts#L2105)

<!-- END GENERATED -->
