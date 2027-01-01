[MemoryJS Reference](../../index.md) / [agent](index.md) / ConsolidationPipelineConfig

# ConsolidationPipelineConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ConsolidationPipeline.ts:69`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationPipeline.ts#L69)

**Usage**

```ts
interface ConsolidationPipelineConfig
```

Configuration for ConsolidationPipeline.

## Import

```ts
import type { ConsolidationPipelineConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ConsolidationPipelineConfig
```

## Public Members

<a id="member-summarizationenabled"></a>
- `summarizationEnabled?: boolean` — Enable observation summarization (default: true)
<a id="member-patternextractionenabled"></a>
- `patternExtractionEnabled?: boolean` — Enable pattern extraction (default: true)
<a id="member-minpromotionconfidence"></a>
- `minPromotionConfidence?: number` — Minimum confidence for promotion (default: 0.7)
<a id="member-minpromotionconfirmations"></a>
- `minPromotionConfirmations?: number` — Minimum confirmations for promotion (default: 2)
<a id="member-preserveoriginals"></a>
- `preserveOriginals?: boolean` — Preserve originals after promotion (default: false)
<a id="member-similaritythreshold"></a>
- `similarityThreshold?: number` — Similarity threshold for observation grouping (default: 0.8)
<a id="member-maxduplicatecomparisons"></a>
- `maxDuplicateComparisons?: number` — Hard cap on entity duplicate comparisons per run (default: 100,000).

## See Also

[`ConsolidationPipeline`](ConsolidationPipeline.md) · [`HeuristicExtractionStage`](HeuristicExtractionStage.md) · [`HeuristicExtractionStageConfig`](HeuristicExtractionStageConfig.md) · [`ObservationDedupReportStage`](ObservationDedupReportStage.md) · [`ObservationDedupReportStageConfig`](ObservationDedupReportStageConfig.md) · [`PipelineStage`](PipelineStage.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ConsolidationPipeline.ts#L69`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationPipeline.ts#L69)

<!-- END GENERATED -->
