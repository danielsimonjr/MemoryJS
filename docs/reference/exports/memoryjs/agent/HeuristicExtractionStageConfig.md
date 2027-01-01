[MemoryJS Reference](../../index.md) / [agent](index.md) / HeuristicExtractionStageConfig

# HeuristicExtractionStageConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ConsolidationPipeline.ts:1936`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationPipeline.ts#L1936)

**Usage**

```ts
interface HeuristicExtractionStageConfig
```

Configuration for `HeuristicExtractionStage`.

## Import

```ts
import type { HeuristicExtractionStageConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface HeuristicExtractionStageConfig
```

## Public Members

<a id="member-minconfidence"></a>
- `minConfidence?: number` — Minimum `ReflectionRecord.generalization_confidence` to consider a reflection as an extraction source. Default 0.4.
<a id="member-maxperrun"></a>
- `maxPerRun?: number` — Circuit-breaker on heuristics emitted per run. Default 50.
<a id="member-failureconfidence"></a>
- `failureConfidence?: number` — Initial confidence applied to heuristics derived from resolved failures. Default 0.6.
<a id="member-reflectionconfidencecap"></a>
- `reflectionConfidenceCap?: number` — Cap on the initial confidence applied to heuristics derived from reflections (`min(generalization_confidence, cap)`). Default 0.7 — reflections are aggregates so we trust them more than a single resolved failure, but cap below 1.0 to leave headroom for `reinforce` to keep raising it.

## See Also

[`ConsolidationPipeline`](ConsolidationPipeline.md) · [`ConsolidationPipelineConfig`](ConsolidationPipelineConfig.md) · [`HeuristicExtractionStage`](HeuristicExtractionStage.md) · [`ObservationDedupReportStage`](ObservationDedupReportStage.md) · [`ObservationDedupReportStageConfig`](ObservationDedupReportStageConfig.md) · [`PipelineStage`](PipelineStage.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ConsolidationPipeline.ts#L1936`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationPipeline.ts#L1936)

<!-- END GENERATED -->
