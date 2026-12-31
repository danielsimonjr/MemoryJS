[MemoryJS Reference](../../index.md) / [core](index.md) / createStorageFromPath

# createStorageFromPath

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/StorageFactory.ts:173`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/StorageFactory.ts#L173)

**Usage**

```ts
createStorageFromPath(path)
```

Create a storage instance from a file path.

## Import

```ts
import { createStorageFromPath } from '@danielsimonjr/memoryjs';
```

## Details

- Uses default storage type (jsonl) or MEMORY_STORAGE_TYPE env var.
- **Param:** path - Path to storage file
- **Returns:** IGraphStorage implementation

## TypeScript Signatures

```ts
function createStorageFromPath(path: string): IGraphStorage
```

## See Also

[`createStorage`](createStorage.md) · [`preloadSQLiteStorage`](preloadSQLiteStorage.md) · [`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md) · [`DeltaCapableStorage`](DeltaCapableStorage.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/StorageFactory.ts#L173`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/StorageFactory.ts#L173)

<!-- END GENERATED -->
