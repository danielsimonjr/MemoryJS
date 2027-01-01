[MemoryJS Reference](../../index.md) / [agent](index.md) / StageResult

# StageResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ConsolidationPipeline.ts:102`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationPipeline.ts#L102)

**Usage**

```ts
interface StageResult
```

Result from a single pipeline stage.

## Import

```ts
import type { StageResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface StageResult
```

## Public Members

<a id="member-processed"></a>
- `processed: number` — Number of entities processed
<a id="member-transformed"></a>
- `transformed: number` — Number of entities transformed
<a id="member-errors"></a>
- `errors: string[]` — Error messages from this stage

## See Also

[`ConsolidationPipeline`](ConsolidationPipeline.md) · [`ConsolidationPipelineConfig`](ConsolidationPipelineConfig.md) · [`HeuristicExtractionStage`](HeuristicExtractionStage.md) · [`HeuristicExtractionStageConfig`](HeuristicExtractionStageConfig.md) · [`ObservationDedupReportStage`](ObservationDedupReportStage.md) · [`ObservationDedupReportStageConfig`](ObservationDedupReportStageConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ConsolidationPipeline.ts#L102`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationPipeline.ts#L102)

<!-- END GENERATED -->
