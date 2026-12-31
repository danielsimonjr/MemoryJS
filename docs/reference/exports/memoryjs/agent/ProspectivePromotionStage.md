[MemoryJS Reference](../../index.md) / [agent](index.md) / ProspectivePromotionStage

# ProspectivePromotionStage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ConsolidationPipeline.ts:1671`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ConsolidationPipeline.ts#L1671)

**Usage**

```ts
new ProspectivePromotionStage(storage)
```

Pipeline stage that promotes fired prospective intentions to episodic memory. Closes the prospective-memory lifecycle: a fired intention whose action delivered content (`'inject-context'`) becomes a permanent episodic record tagged `'prospective-fulfilled'`.

## Import

```ts
import { ProspectivePromotionStage } from '@danielsimonjr/memoryjs';
```

## Details

- `invoke` and `tag-related` actions are NOT promoted — they have   side-effects but no payload worth archiving as episodic content. - Idempotent: re-running on an already-promoted entity is a no-op   (the entity's `memoryType` is now `'episodic'`, so the prospective   filter excludes it). - Self-sufficient: scans storage independently of the `entities`   argument from the pipeline (prospective intentions aren't in the   working-memory candidate set).
- Register via `ConsolidationPipeline.registerStage(new ProspectivePromotionStage(storage))`.

## TypeScript Signatures

```ts
class ProspectivePromotionStage
new ProspectivePromotionStage(storage: IGraphStorage): ProspectivePromotionStage
```

## Public Members

<a id="member-name"></a>
- `readonly name: "prospective-promotion"` — Stage name for logging/debugging
<a id="member-process"></a>
- `process(_entities: AgentEntity[], _options: ConsolidateOptions): Promise<StageResult>` — Process entities through this stage

## See Also

[`ConsolidationPipeline`](ConsolidationPipeline.md) · [`ConsolidationPipelineConfig`](ConsolidationPipelineConfig.md) · [`HeuristicExtractionStage`](HeuristicExtractionStage.md) · [`HeuristicExtractionStageConfig`](HeuristicExtractionStageConfig.md) · [`ObservationDedupReportStage`](ObservationDedupReportStage.md) · [`ObservationDedupReportStageConfig`](ObservationDedupReportStageConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ConsolidationPipeline.ts#L1671`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ConsolidationPipeline.ts#L1671)

<!-- END GENERATED -->
