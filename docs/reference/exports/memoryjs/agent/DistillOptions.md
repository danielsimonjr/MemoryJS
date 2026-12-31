[MemoryJS Reference](../../index.md) / [agent](index.md) / DistillOptions

# DistillOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/TrajectoryCompressor.ts:30`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/TrajectoryCompressor.ts#L30)

**Usage**

```ts
interface DistillOptions
```

Options for `TrajectoryCompressor.distill`.

## Import

```ts
import type { DistillOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface DistillOptions
```

## Public Members

<a id="member-preservetemporalorder"></a>
- `preserveTemporalOrder?: boolean` — Keep events in the order they arrived. Default true.
<a id="member-maxlength"></a>
- `maxLength?: number` — Hard cap on the produced summary length (chars). Default 2000.
<a id="member-importancethreshold"></a>
- `importanceThreshold?: number` — Drop observations whose embedded importance signal is below this. Currently uses a simple length-based heuristic (PatternDetector doesn't expose a per-observation score). Default 0.
<a id="member-preserveentities"></a>
- `preserveEntities?: string[]` — Entity names whose observations should be preserved verbatim.

## See Also

[`CompressedMemory`](CompressedMemory.md) · [`Granularity`](Granularity.md) · [`RedundancyGroup`](RedundancyGroup.md) · [`TrajectoryCompressor`](TrajectoryCompressor.md) · [`TrajectoryCompressorConfig`](TrajectoryCompressorConfig.md) · [`TrajectoryMergeStrategy`](TrajectoryMergeStrategy.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/TrajectoryCompressor.ts#L30`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/TrajectoryCompressor.ts#L30)

<!-- END GENERATED -->
