[MemoryJS Reference](../../index.md) / [utils](index.md) / deleteFromMapWithFlushRollback

# deleteFromMapWithFlushRollback

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/mutateMapWithFlushRollback.ts:55`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/mutateMapWithFlushRollback.ts#L55)

**Usage**

```ts
deleteFromMapWithFlushRollback(cache, key, flush)
```

Removes `key` from `cache` and flushes. Returns `false` without flushing when the key is absent. On flush failure, clears `cache`, restores the snapshotted entries in their previous order and rethrows.

## Import

```ts
import { deleteFromMapWithFlushRollback } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** cache - Map to change in place
- **Param:** key - Key to remove
- **Param:** flush - Persists the map after the removal
- **Returns:** `true` when the key was present and removed

## TypeScript Signatures

```ts
function deleteFromMapWithFlushRollback<K, V>(cache: Map<K, V>, key: K, flush: (map: Map<K, V>) => Promise<void>): Promise<boolean>
```

## See Also

[`clearMapWithFlushRollback`](clearMapWithFlushRollback.md) · [`mutateMapWithFlushRollback`](mutateMapWithFlushRollback.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/mutateMapWithFlushRollback.ts#L55`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/mutateMapWithFlushRollback.ts#L55)

<!-- END GENERATED -->
