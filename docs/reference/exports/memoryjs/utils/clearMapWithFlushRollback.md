[MemoryJS Reference](../../index.md) / [utils](index.md) / clearMapWithFlushRollback

# clearMapWithFlushRollback

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/mutateMapWithFlushRollback.ts:26`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/mutateMapWithFlushRollback.ts#L26)

**Usage**

```ts
clearMapWithFlushRollback(cache, flush)
```

Clears `cache` and flushes. On flush failure, puts the snapshotted entries back in their previous order and rethrows. An empty cache returns before flush.

## Import

```ts
import { clearMapWithFlushRollback } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function clearMapWithFlushRollback<K, V>(cache: Map<K, V>, flush: (map: Map<K, V>) => Promise<void>): Promise<void>
```

## See Also

[`deleteFromMapWithFlushRollback`](deleteFromMapWithFlushRollback.md) · [`mutateMapWithFlushRollback`](mutateMapWithFlushRollback.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/mutateMapWithFlushRollback.ts#L26`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/mutateMapWithFlushRollback.ts#L26)

<!-- END GENERATED -->
