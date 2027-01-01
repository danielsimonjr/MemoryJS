[MemoryJS Reference](../../index.md) / [core](index.md) / createStorage

# createStorage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/StorageFactory.ts:137`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/StorageFactory.ts#L137)

**Usage**

```ts
createStorage(config)
```

Create a storage instance based on configuration.

## Import

```ts
import { createStorage } from '@danielsimonjr/memoryjs';
```

## Details

- Uses environment variable MEMORY_STORAGE_TYPE to override default.
- **Param:** config - Storage configuration
- **Returns:** IGraphStorage implementation
- **Throws:** Error if storage type is not supported

### TypeScript signatures

```ts
function createStorage(config: StorageConfig): IGraphStorage
```

## Examples

**In[1]:=**
```ts
// Create default JSONL storage
const storage = createStorage({ type: 'jsonl', path: './memory.jsonl' });

// Create SQLite storage
const storage = createStorage({ type: 'sqlite', path: './memory.db' });

// Or use path-only shorthand (uses MEMORY_STORAGE_TYPE env var or defaults to jsonl)
const storage = createStorageFromPath('./memory.jsonl');
```
*Not executed during generation.*

## See Also

[`createStorageFromPath`](createStorageFromPath.md) · [`preloadSQLiteStorage`](preloadSQLiteStorage.md) · [`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md) · [`DeltaCapableStorage`](DeltaCapableStorage.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/StorageFactory.ts#L137`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/StorageFactory.ts#L137)

<!-- END GENERATED -->
