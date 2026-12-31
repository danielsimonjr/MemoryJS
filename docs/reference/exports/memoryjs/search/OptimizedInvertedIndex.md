[MemoryJS Reference](../../index.md) / [search](index.md) / OptimizedInvertedIndex

# OptimizedInvertedIndex

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/OptimizedInvertedIndex.ts:111`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/OptimizedInvertedIndex.ts#L111)

**Usage**

```ts
new OptimizedInvertedIndex()
```

Optimized Inverted Index using integer document IDs.

## Import

```ts
import { OptimizedInvertedIndex } from '@danielsimonjr/memoryjs';
```

## Details

- Memory Optimizations: 1. Uses integer IDs instead of string entity names 2. Stores posting lists as Uint32Array (4 bytes per ID vs ~20+ bytes per string) 3. Maintains sorted posting lists for efficient intersection
- Performance Optimizations: 1. Maintains sorted order incrementally via O(log n) binary search on re-index/remove 2. Adaptive two-pointer merge + galloping search over reusable ping-pong Uint32Array buffers 3. Resident WebAssembly linear-memory posting slab above crossover with automatic JS fallback 4. Generation-stamped union avoiding Set<number> hashing allocations

## TypeScript Signatures

```ts
class OptimizedInvertedIndex
new OptimizedInvertedIndex(): OptimizedInvertedIndex
```

## Public Members

<a id="member-adddocument"></a>
- `addDocument(entityName: string, terms: string[]): void` — Add a document to the index.
<a id="member-removedocument"></a>
- `removeDocument(entityName: string): boolean` — Remove a document from the index.
<a id="member-finalize"></a>
- `finalize(): void` — Finalize the index by converting posting lists to Uint32Array.  This should be called after bulk indexing for optimal memory usage. Above the WASM crossover threshold, packs posting lists contiguously into resident WebAssembly linear memory with zero-copy `Uint32Array` views. The index can still be updated after finalization, but it will temporarily use more memory during updates.
<a id="member-getpostinglist"></a>
- `getPostingList(term: string): PostingListResult | undefined` — Get posting list for a term.
<a id="member-intersect"></a>
- `intersect(terms: string[]): string[]` — Perform intersection of posting lists for multiple terms.  Returns entity names that contain ALL specified terms.
<a id="member-union"></a>
- `union(terms: string[]): string[]` — Perform union of posting lists for multiple terms.  Returns entity names that contain ANY of the specified terms.
<a id="member-search"></a>
- `search(term: string): string[]` — Get entities containing a single term.
<a id="member-getmemoryusage"></a>
- `getMemoryUsage(): IndexMemoryUsage` — Get memory usage statistics.
<a id="member-clear"></a>
- `clear(): void` — Clear the entire index.
<a id="member-documentcount"></a>
- `documentCount: number` — Get the number of documents in the index.
<a id="member-termcount"></a>
- `termCount: number` — Get the number of unique terms in the index.
<a id="member-hasdocument"></a>
- `hasDocument(entityName: string): boolean` — Check if an entity is indexed.
<a id="member-hasterm"></a>
- `hasTerm(term: string): boolean` — Check if a term exists in the index.
<a id="member-health"></a>
- `health(): IndexHealthSnapshot` — Health snapshot for `IndexHealthMonitor`.  Staleness is `'unknown'` for an empty / never-built index, `'dirty'` when there are pending writes that have not been finalised into `Uint32Array` posting lists, and `'fresh'` otherwise.

## Examples

**In[1]:=**
```ts
const index = new OptimizedInvertedIndex();
index.addDocument('entity1', ['machine', 'learning', 'ai']);
index.addDocument('entity2', ['deep', 'learning', 'neural']);

// Find documents containing both 'machine' AND 'learning'
const results = index.intersect(['machine', 'learning']);
console.log(results); // ['entity1']
```
*Not executed during generation.*

## See Also

[`IndexMemoryUsage`](IndexMemoryUsage.md) · [`PostingListResult`](PostingListResult.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/OptimizedInvertedIndex.ts#L111`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/OptimizedInvertedIndex.ts#L111)

<!-- END GENERATED -->
