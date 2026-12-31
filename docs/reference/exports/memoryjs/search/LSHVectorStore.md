[MemoryJS Reference](../../index.md) / [search](index.md) / LSHVectorStore

# LSHVectorStore

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/LSHVectorStore.ts:27`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/LSHVectorStore.ts#L27)

**Usage**

```ts
new LSHVectorStore(options?)
```

Approximate retrieval with exact cosine reranking of candidates. Small corpora and queries with fewer than k candidates use an exact fallback. Recall is not guaranteed: choose tables/bits using a representative recall@k benchmark. Vectors are copied on add/get so caller mutation cannot corrupt bucket keys.

## Import

```ts
import { LSHVectorStore } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class LSHVectorStore
new LSHVectorStore(options?: LSHVectorStoreOptions): LSHVectorStore
```

## Public Members

<a id="member-add"></a>
- `add(name: string, vector: number[], contentHash?: string): void` — Insert or replace a copied vector and its optional source-content hash.
<a id="member-search"></a>
- `search(query: number[], k: number): VectorSearchResult[]` — Retrieve up to k candidates, reranked by exact cosine; ties use insertion order.
<a id="member-remove"></a>
- `remove(name: string): boolean` — Remove a vector and every hash-table membership, returning whether it existed.
<a id="member-size"></a>
- `size(): number` — Number of stored vectors.
<a id="member-has"></a>
- `has(name: string): boolean` — Whether the named vector exists.
<a id="member-get"></a>
- `get(name: string): number[] | undefined` — Return a defensive copy of the named vector.
<a id="member-getcontenthash"></a>
- `getContentHash(name: string): string | undefined` — Return the optional source-content hash last supplied on add.
<a id="member-clear"></a>
- `clear(): void` — Remove every vector and projection index.
<a id="member-getlastcandidatecount"></a>
- `getLastCandidateCount(): number` — Number of exact cosine evaluations in the most recent search.

## See Also

[`LSHVectorStoreOptions`](LSHVectorStoreOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/LSHVectorStore.ts#L27`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/LSHVectorStore.ts#L27)

<!-- END GENERATED -->
