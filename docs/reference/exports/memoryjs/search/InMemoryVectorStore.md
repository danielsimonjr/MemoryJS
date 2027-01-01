[MemoryJS Reference](../../index.md) / [search](index.md) / InMemoryVectorStore

# InMemoryVectorStore

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/VectorStore.ts:57`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/VectorStore.ts#L57)

**Usage**

```ts
new InMemoryVectorStore()
```

In-Memory Vector Store

## Import

```ts
import { InMemoryVectorStore } from '@danielsimonjr/memoryjs';
```

## Details

- Stores vectors in memory using a Map for O(1) add/remove operations and maintains lazily-built contiguous typed-array slabs per dimension for fast cosine similarity search. Below the WASM crossover threshold (or for low-dimensional vectors), runs an optimized 4x-unrolled Float64 loop with precomputed norms. Above crossover, promotes the slab into resident WebAssembly linear memory and runs a 4x-unrolled SIMD `f32x4` batch kernel with automatic fallback to optimized JS when WebAssembly SIMD is unavailable.

### TypeScript signatures

```ts
class InMemoryVectorStore
new InMemoryVectorStore(): InMemoryVectorStore
```

## Public Members

<a id="member-add"></a>
- `add(entityName: string, vector: number[]): void` — Add a vector for an entity.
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
<a id="member-getentitynames"></a>
- `getEntityNames(): string[]` — Get all entity names with stored vectors.
<a id="member-loadfrom"></a>
- `loadFrom(entries: Iterable<[string, number[]]>): void` — Load vectors from an iterable source.

## Examples

**In[1]:=**
```ts
const store = new InMemoryVectorStore();
store.add("entity1", [0.1, 0.2, 0.3]);
store.add("entity2", [0.4, 0.5, 0.6]);
const results = store.search([0.1, 0.2, 0.3], 5);
console.log(results); // [{ name: "entity1", score: 1.0 }, ...]
```
*Not executed during generation.*

## See Also

[`createVectorStore`](createVectorStore.md) · [`SQLiteStorageWithEmbeddings`](SQLiteStorageWithEmbeddings.md) · [`SQLiteVectorStore`](SQLiteVectorStore.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/VectorStore.ts#L57`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/VectorStore.ts#L57)

<!-- END GENERATED -->
