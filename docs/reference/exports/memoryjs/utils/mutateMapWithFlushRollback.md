[MemoryJS Reference](../../index.md) / [utils](index.md) / mutateMapWithFlushRollback

# mutateMapWithFlushRollback

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/mutateMapWithFlushRollback.ts:4`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/mutateMapWithFlushRollback.ts#L4)

**Usage**

```ts
mutateMapWithFlushRollback(cache, key, value, flush)
```

Updates a map entry and flushes; restores the prior entry if flush fails.

## Import

```ts
import { mutateMapWithFlushRollback } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function mutateMapWithFlushRollback<K, V>(cache: Map<K, V>, key: K, value: V, flush: (map: Map<K, V>) => Promise<void>): Promise<void>
```

## See Also

[`clearMapWithFlushRollback`](clearMapWithFlushRollback.md) · [`deleteFromMapWithFlushRollback`](deleteFromMapWithFlushRollback.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/mutateMapWithFlushRollback.ts#L4`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/mutateMapWithFlushRollback.ts#L4)

<!-- END GENERATED -->
