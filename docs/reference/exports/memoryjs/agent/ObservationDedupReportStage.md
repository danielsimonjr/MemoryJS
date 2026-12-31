[MemoryJS Reference](../../index.md) / [agent](index.md) / ObservationDedupReportStage

# ObservationDedupReportStage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ConsolidationPipeline.ts:2127`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ConsolidationPipeline.ts#L2127)

**Usage**

```ts
new ObservationDedupReportStage(manager, config)
```

Diagnostic `PipelineStage` that reports cross-entity duplicate observations without mutating anything. Emits one `[info]`-prefixed entry per duplicate group on `StageResult.errors`, mirroring `ReflectionStage`'s diagnostic convention (the `[info]` prefix marks the entry as non-fatal — aggregators that gate on `errors.length` should filter it out). `transformed` is always 0.

## Import

```ts
import { ObservationDedupReportStage } from '@danielsimonjr/memoryjs';
```

## Details

- Not auto-registered on `ConsolidationPipeline` — construct and `registerStage()` explicitly when you want periodic reporting.

## TypeScript Signatures

```ts
class ObservationDedupReportStage
new ObservationDedupReportStage(manager: ObservationDedupManager, config?: ObservationDedupReportStageConfig): ObservationDedupReportStage
```

## Public Members

<a id="member-name"></a>
- `readonly name: "observation-dedup-report"` — Stage name for logging/debugging
<a id="member-process"></a>
- `process(_entities: AgentEntity[], _options: ConsolidateOptions): Promise<StageResult>` — Process entities through this stage

## See Also

[`ConsolidationPipeline`](ConsolidationPipeline.md) · [`ConsolidationPipelineConfig`](ConsolidationPipelineConfig.md) · [`HeuristicExtractionStage`](HeuristicExtractionStage.md) · [`HeuristicExtractionStageConfig`](HeuristicExtractionStageConfig.md) · [`ObservationDedupReportStageConfig`](ObservationDedupReportStageConfig.md) · [`PipelineStage`](PipelineStage.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ConsolidationPipeline.ts#L2127`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ConsolidationPipeline.ts#L2127)

<!-- END GENERATED -->
