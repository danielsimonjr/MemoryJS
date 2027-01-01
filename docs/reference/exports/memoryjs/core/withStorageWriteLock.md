[MemoryJS Reference](../../index.md) / [core](index.md) / withStorageWriteLock

# withStorageWriteLock

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/storageCapabilities.ts:108`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/storageCapabilities.ts#L108)

**Usage**

```ts
withStorageWriteLock(storage, fn)
```

Run `fn` while holding the storage's manager-level write lock. Storages without `graphMutex` run `fn` directly. The lock is released in `finally` even when `fn` throws.

## Import

```ts
import { withStorageWriteLock } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function withStorageWriteLock<T>(storage: IGraphStorage, fn: () => Promise<T>): Promise<T>
```

## See Also

[`DeltaCapableStorage`](DeltaCapableStorage.md) · [`hasDeltaPrimitives`](hasDeltaPrimitives.md) · [`hasWriteLock`](hasWriteLock.md) · [`WriteLockableStorage`](WriteLockableStorage.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/storageCapabilities.ts#L108`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/storageCapabilities.ts#L108)

<!-- END GENERATED -->
