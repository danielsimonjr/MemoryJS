[MemoryJS Reference](../../index.md) / [agent](index.md) / CompressedMemory

# CompressedMemory

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/TrajectoryCompressor.ts:46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/TrajectoryCompressor.ts#L46)

**Usage**

```ts
interface CompressedMemory
```

Result of `distill`: a summary, key facts, and the details that it kept and dropped.

## Import

```ts
import type { CompressedMemory } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CompressedMemory
```

## Public Members

<a id="member-summary"></a>
- `summary: string` — Plain-text rollup spanning the compressed observations.
<a id="member-keyfacts"></a>
- `keyFacts: string[]` — Bullet-style key facts extracted from the input.
<a id="member-originalcount"></a>
- `originalCount: number` — Number of input observations.
<a id="member-compressionratio"></a>
- `compressionRatio: number` — Output-length / input-length ratio (0..1; lower = more compression).
<a id="member-preserveddetails"></a>
- `preservedDetails: string[]` — Observations explicitly retained (e.g., from `preserveEntities`).
<a id="member-discardeddetails"></a>
- `discardedDetails: string[]` — Observations that were dropped from the summary.

## See Also

[`DistillOptions`](DistillOptions.md) · [`Granularity`](Granularity.md) · [`RedundancyGroup`](RedundancyGroup.md) · [`TrajectoryCompressor`](TrajectoryCompressor.md) · [`TrajectoryCompressorConfig`](TrajectoryCompressorConfig.md) · [`TrajectoryMergeStrategy`](TrajectoryMergeStrategy.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/TrajectoryCompressor.ts#L46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/TrajectoryCompressor.ts#L46)

<!-- END GENERATED -->
