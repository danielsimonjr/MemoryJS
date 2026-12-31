[MemoryJS Reference](../../index.md) / [core](index.md) / hasWriteLock

# hasWriteLock

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/storageCapabilities.ts:64`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/storageCapabilities.ts#L64)

**Usage**

```ts
hasWriteLock(storage)
```

True when the storage exposes a `graphMutex` with an `acquire` method.

## Import

```ts
import { hasWriteLock } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function hasWriteLock(storage: IGraphStorage): storage is WriteLockableStorage
```

## See Also

[`DeltaCapableStorage`](DeltaCapableStorage.md) · [`hasDeltaPrimitives`](hasDeltaPrimitives.md) · [`withStorageWriteLock`](withStorageWriteLock.md) · [`WriteLockableStorage`](WriteLockableStorage.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/storageCapabilities.ts#L64`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/storageCapabilities.ts#L64)

<!-- END GENERATED -->
