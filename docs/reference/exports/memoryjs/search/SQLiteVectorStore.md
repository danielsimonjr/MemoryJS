[MemoryJS Reference](../../index.md) / [search](index.md) / SQLiteVectorStore

# SQLiteVectorStore

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/VectorStore.ts:454`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/VectorStore.ts#L454)

**Usage**

```ts
new SQLiteVectorStore(storage?, embeddingModel?)
```

SQLite Vector Store

## Import

```ts
import { SQLiteVectorStore } from '@danielsimonjr/memoryjs';
```

## Details

- Persists vectors to SQLite storage while maintaining an in-memory cache for fast search operations. Combines persistence with performance.
- Uses SQLiteStorage's embedding storage methods for persistence.

### TypeScript signatures

```ts
class SQLiteVectorStore
new SQLiteVectorStore(storage?: SQLiteStorageWithEmbeddings, embeddingModel?: string): SQLiteVectorStore
```

## Public Members

<a id="member-initialize"></a>
- `initialize(): Promise<void>` — Initialize the store by loading vectors from SQLite.
<a id="member-add"></a>
- `add(entityName: string, vector: number[], contentHash?: string): void` — Add a vector for an entity. Stores in both memory and SQLite for persistence.
<a id="member-search"></a>
- `search(queryVector: number[], k: number): VectorSearchResult[]` — Search for similar vectors using cosine similarity.
<a id="member-remove"></a>
- `remove(entityName: string): boolean` — Remove a vector by entity name.
<a id="member-size"></a>
- `size(): number` — Get the number of vectors stored.
<a id="member-clear"></a>
- `clear(): void` — Clear all vectors from the store.
<a id="member-has"></a>
- `has(entityName: string): boolean` — Check if a vector exists for an entity.
<a id="member-get"></a>
- `get(entityName: string): number[] | undefined` — Get the vector for an entity.
<a id="member-getcontenthash"></a>
- `getContentHash(entityName: string): string | undefined` — Get the content hash stored with the vector for an entity.
<a id="member-setstorage"></a>
- `setStorage(storage: SQLiteStorageWithEmbeddings): void` — Set the SQLite storage reference.
<a id="member-setembeddingmodel"></a>
- `setEmbeddingModel(model: string): void` — Set the embedding model name.

## Examples

**In[1]:=**
```ts
const store = new SQLiteVectorStore(sqliteStorage);
await store.initialize();
store.add("entity1", [0.1, 0.2, 0.3]);
const results = store.search([0.1, 0.2, 0.3], 5);
```
*Not executed during generation.*

## See Also

[`createVectorStore`](createVectorStore.md) · [`InMemoryVectorStore`](InMemoryVectorStore.md) · [`SQLiteStorageWithEmbeddings`](SQLiteStorageWithEmbeddings.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/VectorStore.ts#L454`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/VectorStore.ts#L454)

<!-- END GENERATED -->
