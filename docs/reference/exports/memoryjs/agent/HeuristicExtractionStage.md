[MemoryJS Reference](../../index.md) / [agent](index.md) / HeuristicExtractionStage

# HeuristicExtractionStage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ConsolidationPipeline.ts:1987`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ConsolidationPipeline.ts#L1987)

**Usage**

```ts
new HeuristicExtractionStage(storage, heuristicManager, config)
```

Pipeline stage that crystallises resolved `FailureRecord`s and qualifying `ReflectionRecord`s into `HeuristicEntity` records.

## Import

```ts
import { HeuristicExtractionStage } from '@danielsimonjr/memoryjs';
```

## Details

- Triggers: - The default `ConsolidationPipeline.runAutoConsolidation()` cycle   (no env gate: the stage is not wired into the default cycle by   `ManagerContext`; callers add it to the pipeline explicitly). - `runOnResolution(failureId)` for an explicit single-failure pass,   mirroring `ReflectionStage.runOnSessionEnd`.
- Extraction rules (deliberately conservative): 1. **Resolved failures** with non-empty `resolvedReason` AND    `alternative_taken`:    - condition = `failureRecord.applicability_hint`    - action    = `"Avoid: ${attempted}. Prefer: ${alternative_taken}"`    - initialConfidence = `failureConfidence` (default 0.6) 2. **Reflections** with `experienceType` set AND    `generalization_confidence >= minConfidence` AND non-empty    `keyInsights[]`: one heuristic per insight.    - condition = `reflectionRecord.summary`    - action    = the `keyInsight` string    - initialConfidence = `min(generalization_confidence, reflectionConfidenceCap)`
- Content-hash dedup: each candidate is content-addressed by `h_${sha256(condition + '|' + action)}` and `HeuristicManager.add` is called with that explicit id — repeat runs are idempotent.

## TypeScript Signatures

```ts
class HeuristicExtractionStage
new HeuristicExtractionStage(storage: IGraphStorage, heuristicManager: HeuristicManager, config?: HeuristicExtractionStageConfig): HeuristicExtractionStage
```

## Public Members

<a id="member-name"></a>
- `readonly name: "heuristic-extraction"` — Stage name for logging/debugging
<a id="member-process"></a>
- `process(_entities: AgentEntity[], _options: ConsolidateOptions): Promise<StageResult>` — Process entities through this stage
<a id="member-runonresolution"></a>
- `runOnResolution(failureId: string): Promise<StageResult>` — Scope the extraction to a single failure. Useful as a session-end or `markResolved`-time hook so a single resolution immediately produces its heuristic without waiting on the next consolidation cycle.

## See Also

[`ConsolidationPipeline`](ConsolidationPipeline.md) · [`ConsolidationPipelineConfig`](ConsolidationPipelineConfig.md) · [`HeuristicExtractionStageConfig`](HeuristicExtractionStageConfig.md) · [`ObservationDedupReportStage`](ObservationDedupReportStage.md) · [`ObservationDedupReportStageConfig`](ObservationDedupReportStageConfig.md) · [`PipelineStage`](PipelineStage.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ConsolidationPipeline.ts#L1987`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ConsolidationPipeline.ts#L1987)

<!-- END GENERATED -->
