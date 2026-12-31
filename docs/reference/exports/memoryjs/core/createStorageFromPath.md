[MemoryJS Reference](../../index.md) / [core](index.md) / createStorageFromPath

# createStorageFromPath

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/StorageFactory.ts:173`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/StorageFactory.ts#L173)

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

### TypeScript signatures

```ts
function createStorageFromPath(path: string): IGraphStorage
```

## See Also

[`createStorage`](createStorage.md) · [`preloadSQLiteStorage`](preloadSQLiteStorage.md) · [`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md) · [`DeltaCapableStorage`](DeltaCapableStorage.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/StorageFactory.ts#L173`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/StorageFactory.ts#L173)

<!-- END GENERATED -->
