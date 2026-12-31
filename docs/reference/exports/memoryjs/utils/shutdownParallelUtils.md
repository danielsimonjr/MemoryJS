[MemoryJS Reference](../../index.md) / [utils](index.md) / shutdownParallelUtils

# shutdownParallelUtils

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/parallelUtils.ts:41`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/parallelUtils.ts#L41)

**Usage**

```ts
shutdownParallelUtils()
```

Shutdown the shared worker pool and clean up resources. Should be called when parallel utilities are no longer needed.

## Import

```ts
import { shutdownParallelUtils } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function shutdownParallelUtils(): Promise<void>
```

## See Also

[`getPoolStats`](getPoolStats.md) · [`parallelFilter`](parallelFilter.md) · [`parallelMap`](parallelMap.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/parallelUtils.ts#L41`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/parallelUtils.ts#L41)

<!-- END GENERATED -->
