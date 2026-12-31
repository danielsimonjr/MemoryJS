[MemoryJS Reference](../../index.md) / [agent](index.md) / TrajectoryMergeStrategy

# TrajectoryMergeStrategy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/TrajectoryCompressor.ts:80`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/TrajectoryCompressor.ts#L80)

**Usage**

```ts
type TrajectoryMergeStrategy
```

Named `TrajectoryMergeStrategy` to avoid collision with the existing `MergeStrategy` re-exported under `src/features/`.

## Import

```ts
import type { TrajectoryMergeStrategy } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type TrajectoryMergeStrategy =
  | 'keep-newest'
  | 'keep-most-confident'
  | 'union-observations';
```

## See Also

[`CompressedMemory`](CompressedMemory.md) · [`DistillOptions`](DistillOptions.md) · [`Granularity`](Granularity.md) · [`RedundancyGroup`](RedundancyGroup.md) · [`TrajectoryCompressor`](TrajectoryCompressor.md) · [`TrajectoryCompressorConfig`](TrajectoryCompressorConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/TrajectoryCompressor.ts#L80`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/TrajectoryCompressor.ts#L80)

<!-- END GENERATED -->
