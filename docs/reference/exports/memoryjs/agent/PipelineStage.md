[MemoryJS Reference](../../index.md) / [agent](index.md) / PipelineStage

# PipelineStage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ConsolidationPipeline.ts:89`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationPipeline.ts#L89)

**Usage**

```ts
interface PipelineStage
```

Interface for pluggable pipeline stages.

## Import

```ts
import type { PipelineStage } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PipelineStage
```

## Public Members

<a id="member-name"></a>
- `name: string` — Stage name for logging/debugging
<a id="member-process"></a>
- `process(entities: AgentEntity[], options: ConsolidateOptions): Promise<StageResult>` — Process entities through this stage

## See Also

[`ConsolidationPipeline`](ConsolidationPipeline.md) · [`ConsolidationPipelineConfig`](ConsolidationPipelineConfig.md) · [`HeuristicExtractionStage`](HeuristicExtractionStage.md) · [`HeuristicExtractionStageConfig`](HeuristicExtractionStageConfig.md) · [`ObservationDedupReportStage`](ObservationDedupReportStage.md) · [`ObservationDedupReportStageConfig`](ObservationDedupReportStageConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ConsolidationPipeline.ts#L89`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationPipeline.ts#L89)

<!-- END GENERATED -->
