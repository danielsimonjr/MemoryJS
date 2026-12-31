[MemoryJS Reference](../../index.md) / [agent](index.md) / TrajectoryCompressor

# TrajectoryCompressor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/TrajectoryCompressor.ts:98`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/TrajectoryCompressor.ts#L98)

**Usage**

```ts
new TrajectoryCompressor(contextWindow, config?)
```

Compresses observation histories and merges redundant entities.

## Import

```ts
import { TrajectoryCompressor } from '@danielsimonjr/memoryjs';
```

## Details

- Context folding delegates to `ContextWindowManager.compressForContext`. The other methods use token overlap.

### TypeScript signatures

```ts
class TrajectoryCompressor
new TrajectoryCompressor(contextWindow: ContextWindowManager, config?: TrajectoryCompressorConfig): TrajectoryCompressor
```

## Public Members

<a id="member-distill"></a>
- `distill(observations: string[], options?: DistillOptions): Promise<CompressedMemory>` — Compress an observation sequence into a CompressedMemory. Strategy: keep observations whose tokens overlap heavily with the majority (these are the "core" facts), drop low-overlap outliers. Length-truncate the summary at `maxLength`. No LLM dependency yet — pluggable later via a summarizer config option.
<a id="member-abstractatlevel"></a>
- `abstractAtLevel(memories: Entity[], granularity: Granularity): Promise<Entity[]>` — Produce a coarsened view of a set of entities at one of three granularities. `fine` returns the entities unchanged; `medium` trims observations to the top-3 most overlap-y per entity; `coarse` distills each entity's observations into a single summary.
<a id="member-foldcontext"></a>
- `foldContext(working: string, maxTokens: number): Promise<string>` — Compress a working-memory text blob to fit within `maxTokens`. Delegates to `ContextWindowManager.compressForContext` and chooses the compression level based on how aggressively we need to shrink. The `working` parameter is intentionally typed `string` here — the spec talks about `WorkingMemory` but in practice the compressor operates on serialized text.
<a id="member-findredundancies"></a>
- `findRedundancies(entities: Entity[]): Promise<RedundancyGroup[]>` — Identify groups of entities whose observation sets are largely duplicates. Pairs entities whose union-of-observations Jaccard exceeds the configured threshold. O(n²) pairwise; suitable for graphs up to ~1k entities — beyond that, a candidate-blocking pass on tags/projectId would be the natural extension. Algorithmic caveat (greedy single-link): an entity is absorbed into the FIRST seed it overlaps with above threshold; results therefore depend on input ordering when an entity would qualify for multiple seeds. For correctness-critical clustering, use union-find or complete-link clustering instead.
<a id="member-mergeredundant"></a>
- `mergeRedundant(group: RedundancyGroup, strategy: TrajectoryMergeStrategy): Promise<Entity>` — Collapse a redundancy group into a single canonical entity per strategy. Doesn't persist — caller is responsible for the actual `EntityManager.deleteEntities(...)` + `createEntity(merged)` dance if they want the change durable.

## See Also

[`CompressedMemory`](CompressedMemory.md) · [`DistillOptions`](DistillOptions.md) · [`Granularity`](Granularity.md) · [`RedundancyGroup`](RedundancyGroup.md) · [`TrajectoryCompressorConfig`](TrajectoryCompressorConfig.md) · [`TrajectoryMergeStrategy`](TrajectoryMergeStrategy.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/TrajectoryCompressor.ts#L98`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/TrajectoryCompressor.ts#L98)

<!-- END GENERATED -->
