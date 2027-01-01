[MemoryJS Reference](../../index.md) / [agent](index.md) / RedundancyGroup

# RedundancyGroup

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/TrajectoryCompressor.ts:69`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/TrajectoryCompressor.ts#L69)

**Usage**

```ts
interface RedundancyGroup
```

Group of entities that `findRedundancies` treats as duplicates of each other.

## Import

```ts
import type { RedundancyGroup } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RedundancyGroup
```

## Public Members

<a id="member-entities"></a>
- `entities: Entity[]` — All entities considered duplicates of each other.
<a id="member-canonicalname"></a>
- `canonicalName: string` — Suggested canonical name for the merged result.
<a id="member-avgsimilarity"></a>
- `avgSimilarity: number` — Average pairwise similarity within the group, 0..1.

## See Also

[`CompressedMemory`](CompressedMemory.md) · [`DistillOptions`](DistillOptions.md) · [`Granularity`](Granularity.md) · [`TrajectoryCompressor`](TrajectoryCompressor.md) · [`TrajectoryCompressorConfig`](TrajectoryCompressorConfig.md) · [`TrajectoryMergeStrategy`](TrajectoryMergeStrategy.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/TrajectoryCompressor.ts#L69`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/TrajectoryCompressor.ts#L69)

<!-- END GENERATED -->
