[MemoryJS Reference](../../index.md) / [search](index.md) / BM25Search

# BM25Search

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/BM25Search.ts:113`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/BM25Search.ts#L113)

**Usage**

```ts
new BM25Search(storage, config)
```

BM25 Search implementation.

## Import

```ts
import { BM25Search } from '@danielsimonjr/memoryjs';
```

## Details

- BM25 improves over TF-IDF by: 1. Saturating term frequency - prevents long documents from dominating 2. Document length normalization - accounts for varying document sizes
- Formula: score(D,Q) = sum_i( IDF(qi) * (f(qi,D) * (k1 + 1)) / (f(qi,D) + k1 * (1 - b + b * |D|/avgdl)) )
- Where: - f(qi,D) is the term frequency of qi in document D - |D| is the length of document D - avgdl is the average document length - k1 and b are free parameters

## TypeScript Signatures

```ts
class BM25Search
new BM25Search(storage: IGraphStorage, config?: Partial<BM25Config>): BM25Search
```

## Public Members

<a id="member-getconfig"></a>
- `getConfig(): BM25Config` — Get the current configuration.
<a id="member-setconfig"></a>
- `setConfig(config: Partial<BM25Config>): void` — Update configuration parameters.
<a id="member-tokenize"></a>
- `tokenize(text: string, filterStopwords?: boolean): string[]` — Tokenize text into lowercase terms with stopword filtering.
<a id="member-buildindex"></a>
- `buildIndex(): Promise<void>` — Build the BM25 index from the current graph.  Should be called after significant graph changes.
<a id="member-search"></a>
- `search(query: string, limit?: number): Promise<SearchResult[]>` — Search using the BM25 algorithm.  The graph does not reload per query. The method scores candidates from the in-memory index. The method resolves matching candidate entities through the public lookup before bounded selection, so stale hits cannot consume a result slot. The method builds matched fields for each returned hit only. Outside production, each returned entity is a frozen copy, as `loadGraph()` provides. A caller cannot mutate the storage cache through a result.  A `limit` below 1 returns no results.
<a id="member-update"></a>
- `update(changedEntityNames: Set<string>): Promise<void>` — Update the index for changed entities.
<a id="member-adddocument"></a>
- `addDocument(entity: { name: string; entityType: string; observations: string[]; tags?: string[]; }): void` — Incrementally add an entity to the index, mirroring `TFIDFIndexManager.addDocument`. Maintains the running average document length and per-term document-frequency counts so a full `buildIndex()` is not needed after each entity create.  Idempotent: if `entity.name` is already in the index, it is replaced (equivalent to a remove + add).
<a id="member-updatedocument"></a>
- `updateDocument(entity: { name: string; entityType: string; observations: string[]; tags?: string[]; }): void` — Update an entity in the index. Equivalent to `removeDocument` followed by `addDocument`; provided for API symmetry with `TFIDFIndexManager`. No-op when the entity is not yet in the index — call `addDocument` directly if you need to insert a new entity.
<a id="member-removedocument"></a>
- `removeDocument(entityName: string): boolean` — Incrementally remove an entity from the index, mirroring `TFIDFIndexManager.removeDocument`.
<a id="member-clearindex"></a>
- `clearIndex(): void` — Clear the index.
<a id="member-isindexed"></a>
- `isIndexed(): boolean` — Check if the index is built.
<a id="member-getindexstats"></a>
- `getIndexStats(): { documents: number; terms: number; avgDocLength: number; } | null` — Get index statistics.

## Examples

**In[1]:=**
```ts
const bm25 = new BM25Search(storage);
await bm25.buildIndex();
const results = await bm25.search('machine learning');
```
*Not executed during generation.*

## See Also

[`BM25Config`](BM25Config.md) · [`BM25DocumentEntry`](BM25DocumentEntry.md) · [`BM25Index`](BM25Index.md) · [`DEFAULT_BM25_CONFIG`](DEFAULT_BM25_CONFIG.md) · [`STOPWORDS`](STOPWORDS.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/BM25Search.ts#L113`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/BM25Search.ts#L113)

<!-- END GENERATED -->
