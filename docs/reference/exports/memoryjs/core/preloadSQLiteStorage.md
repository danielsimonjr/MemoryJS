[MemoryJS Reference](../../index.md) / [core](index.md) / preloadSQLiteStorage

# preloadSQLiteStorage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/StorageFactory.ts:72`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/StorageFactory.ts#L72)

**Usage**

```ts
preloadSQLiteStorage()
```

Explicitly load and register the SQLiteStorage backend via dynamic `import()`.

## Import

```ts
import { preloadSQLiteStorage } from '@danielsimonjr/memoryjs';
```

## Details

- Not needed for plain Node consumers (the core barrel registers the constructor as a side effect on import). Escape hatch for bundled consumers whose tree-shaker (honouring `"sideEffects": false`) dropped the registration side effect: call and await this once before constructing sqlite-backed storage.

### TypeScript signatures

```ts
function preloadSQLiteStorage(): Promise<void>
```

## See Also

[`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md) · [`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md) · [`DeltaCapableStorage`](DeltaCapableStorage.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/StorageFactory.ts#L72`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/StorageFactory.ts#L72)

<!-- END GENERATED -->
