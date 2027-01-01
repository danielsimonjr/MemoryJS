[MemoryJS Reference](../../index.md) / [search](index.md) / SQLiteStorageWithEmbeddings

# SQLiteStorageWithEmbeddings

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/VectorStore.ts:638`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/VectorStore.ts#L638)

**Usage**

```ts
interface SQLiteStorageWithEmbeddings
```

Interface for SQLite storage with embedding support.

## Import

```ts
import type { SQLiteStorageWithEmbeddings } from '@danielsimonjr/memoryjs';
```

## Details

- This is a subset of SQLiteStorage that only includes embedding-related methods. Allows for loose coupling between VectorStore and SQLiteStorage.

### TypeScript signatures

```ts
interface SQLiteStorageWithEmbeddings
```

## Public Members

<a id="member-storeembedding"></a>
- `storeEmbedding(entityName: string, vector: number[], model: string, contentHash?: string): void` — Store an embedding for an entity.
<a id="member-loadallembeddings"></a>
- `loadAllEmbeddings(): Promise<[string, number[]][]>` — Load all embeddings from storage.
<a id="member-removeembedding"></a>
- `removeEmbedding(entityName: string): void` — Remove an embedding for an entity.
<a id="member-clearallembeddings"></a>
- `clearAllEmbeddings(): void` — Clear all embeddings from storage.
<a id="member-loadembeddingmetadata"></a>
- `loadEmbeddingMetadata?(): Promise<Array<{ entityName: string; embeddingModel: string; contentHash: string | null; }>>` — Load the model name and content hash stored with each embedding.
<a id="member-ensureloaded"></a>
- `ensureLoaded?(): Promise<void>` — Load storage that is not loaded yet.

## See Also

[`createVectorStore`](createVectorStore.md) · [`InMemoryVectorStore`](InMemoryVectorStore.md) · [`SQLiteVectorStore`](SQLiteVectorStore.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/VectorStore.ts#L638`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/VectorStore.ts#L638)

<!-- END GENERATED -->
