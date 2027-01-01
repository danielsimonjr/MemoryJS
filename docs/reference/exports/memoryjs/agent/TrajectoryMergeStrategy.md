[MemoryJS Reference](../../index.md) / [agent](index.md) / TrajectoryMergeStrategy

# TrajectoryMergeStrategy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/TrajectoryCompressor.ts:80`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/TrajectoryCompressor.ts#L80)

**Usage**

```ts
type TrajectoryMergeStrategy
```

Named `TrajectoryMergeStrategy` to avoid collision with the existing `MergeStrategy` re-exported under `src/features/`.

## Import

```ts
import type { TrajectoryMergeStrategy } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/agent/TrajectoryCompressor.ts#L80`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/TrajectoryCompressor.ts#L80)

<!-- END GENERATED -->
