[MemoryJS Reference](../../index.md) / [agent](index.md) / ReflectionStageConfig

# ReflectionStageConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ConsolidationPipeline.ts:1722`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationPipeline.ts#L1722)

**Usage**

```ts
interface ReflectionStageConfig
```

Configuration for `ReflectionStage`.

## Import

```ts
import type { ReflectionStageConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ReflectionStageConfig
```

## Public Members

<a id="member-minconfidence"></a>
- `minConfidence?: number` — Minimum `PatternResult.confidence` to qualify (default 0.4).
<a id="member-minpatternoccurrences"></a>
- `minPatternOccurrences?: number` — `minOccurrences` argument to `PatternDetector.detectPatterns` (default 2).
<a id="member-scope"></a>
- `scope?: ReflectionScope` — Reflection scope written to the new `ReflectionRecord` (default 'session').
<a id="member-maxobservationsperrun"></a>
- `maxObservationsPerRun?: number` — Circuit-breaker on observations per run (default 500).
<a id="member-experienceextractor"></a>
- `experienceExtractor?: ExperienceExtractor` — Optional `ExperienceExtractor` (Phase δ.3). When supplied, the stage builds a `TrajectoryCluster` from the qualifying candidates and passes the resulting `Experience.type` as `ReflectionInput.experienceType` on the created reflection. When omitted, `experienceType` is left undefined.

## See Also

[`ConsolidationPipeline`](ConsolidationPipeline.md) · [`ConsolidationPipelineConfig`](ConsolidationPipelineConfig.md) · [`HeuristicExtractionStage`](HeuristicExtractionStage.md) · [`HeuristicExtractionStageConfig`](HeuristicExtractionStageConfig.md) · [`ObservationDedupReportStage`](ObservationDedupReportStage.md) · [`ObservationDedupReportStageConfig`](ObservationDedupReportStageConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ConsolidationPipeline.ts#L1722`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationPipeline.ts#L1722)

<!-- END GENERATED -->
