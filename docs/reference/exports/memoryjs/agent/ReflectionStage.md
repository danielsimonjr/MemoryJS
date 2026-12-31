[MemoryJS Reference](../../index.md) / [agent](index.md) / ReflectionStage

# ReflectionStage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ConsolidationPipeline.ts:1768`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ConsolidationPipeline.ts#L1768)

**Usage**

```ts
new ReflectionStage(storage, reflectionManager, patternDetector, trajectoryCompressor, config)
```

Pipeline stage that produces `ReflectionEntity` records from candidate episodic memories. Mirrors `ProspectivePromotionStage`'s self-sufficient pattern (scans storage directly; ignores the `entities` argument).

## Import

```ts
import { ReflectionStage } from '@danielsimonjr/memoryjs';
```

## Details

- Pipeline: 1. Load episodic candidates from storage (filter by optional session    when called via `runOnSessionEnd`) 2. Collect observations up to `maxObservationsPerRun` 3. Run `PatternDetector.detectPatterns` → early return if all    patterns are below `minConfidence` 4. Run `TrajectoryCompressor.distill` → derive    `generalization_confidence = min(1 - compressionRatio, maxPatternConfidence)` 5. Call `AgentReflectionManager.create` once (content-hash dedup at that    layer handles repeat runs)
- **Additive semantics** (Sprint 8 user decision): evidence entities are NOT mutated. The reflection sits alongside them as a derived overlay. Re-running is idempotent because `AgentReflectionManager.create` dedups on the evidence-set hash.
- Register on the default pipeline via `ConsolidationPipeline.registerStage(reflectionStage)`, or invoke `stage.runOnSessionEnd(sessionId)` directly from session-end handlers.

## TypeScript Signatures

```ts
class ReflectionStage
new ReflectionStage(storage: IGraphStorage, reflectionManager: AgentReflectionManager, patternDetector: PatternDetector, trajectoryCompressor: TrajectoryCompressor, config?: ReflectionStageConfig): ReflectionStage
```

## Public Members

<a id="member-name"></a>
- `readonly name: "reflection"` — Stage name for logging/debugging
<a id="member-process"></a>
- `process(_entities: AgentEntity[], _options: ConsolidateOptions): Promise<StageResult>` — Process entities through this stage
<a id="member-runonsessionend"></a>
- `runOnSessionEnd(sessionId: string): Promise<StageResult>` — Convenience helper for session-end triggers. Scopes the candidate set to entities whose `sessionId === sessionId`. Sets `sourceSessionId` on the resulting reflection.

## See Also

[`ConsolidationPipeline`](ConsolidationPipeline.md) · [`ConsolidationPipelineConfig`](ConsolidationPipelineConfig.md) · [`HeuristicExtractionStage`](HeuristicExtractionStage.md) · [`HeuristicExtractionStageConfig`](HeuristicExtractionStageConfig.md) · [`ObservationDedupReportStage`](ObservationDedupReportStage.md) · [`ObservationDedupReportStageConfig`](ObservationDedupReportStageConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ConsolidationPipeline.ts#L1768`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ConsolidationPipeline.ts#L1768)

<!-- END GENERATED -->
