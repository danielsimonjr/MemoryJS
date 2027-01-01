[MemoryJS Reference](../../index.md) / [search](index.md) / createVectorStore

# createVectorStore

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/search/VectorStore.ts:708`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/VectorStore.ts#L708)

**Usage**

```ts
createVectorStore(storageType?, storage?, embeddingModel?)
```

Create a vector store based on storage type.

## Import

```ts
import { createVectorStore } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** storageType - Storage type: 'jsonl' or 'sqlite'
- **Param:** storage - Optional SQLite storage reference for 'sqlite' type
- **Param:** embeddingModel - Optional model name for embedding tracking
- **Returns:** Vector store instance

### TypeScript signatures

```ts
function createVectorStore(storageType?: 'jsonl' | 'sqlite', storage?: SQLiteStorageWithEmbeddings, embeddingModel?: string): IVectorStore
```

## See Also

[`InMemoryVectorStore`](InMemoryVectorStore.md) · [`SQLiteStorageWithEmbeddings`](SQLiteStorageWithEmbeddings.md) · [`SQLiteVectorStore`](SQLiteVectorStore.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/VectorStore.ts#L708`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/VectorStore.ts#L708)

<!-- END GENERATED -->
