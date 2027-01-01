[MemoryJS Reference](../../index.md) / [search](index.md) / SemanticSearch

# SemanticSearch

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/SemanticSearch.ts:129`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SemanticSearch.ts#L129)

**Usage**

```ts
new SemanticSearch(embeddingService, vectorStore?, options?)
```

Semantic Search Manager

## Import

```ts
import { SemanticSearch } from '@danielsimonjr/memoryjs';
```

## Details

- Provides semantic similarity search by converting entities to embeddings and storing them in a vector store. Supports search by query text and finding similar entities.

### TypeScript signatures

```ts
class SemanticSearch
new SemanticSearch(embeddingService: EmbeddingService, vectorStore?: IVectorStore, options?: SemanticSearchOptions): SemanticSearch
```

## Public Members

<a id="member-indexall"></a>
- `indexAll(graph: ReadonlyKnowledgeGraph, options?: SemanticIndexOptions): Promise<{ indexed: number; skipped: number; errors: number; }>` — Index all entities in the knowledge graph. Generates embeddings for all entities and stores them in the vector store. Can be called incrementally - only indexes entities that aren't already indexed, or whose content hash differs from the stored hash (see `hashFor`). Phase 9B: Supports cancellation via AbortSignal in options.
<a id="member-indexentity"></a>
- `indexEntity(entity: Entity): Promise<boolean>` — Index a single entity.
<a id="member-removeentity"></a>
- `removeEntity(entityName: string): boolean` — Remove an entity from the index.
<a id="member-search"></a>
- `search(graph: ReadonlyKnowledgeGraph, query: string, limit?: number, minSimilarity?: number): Promise<SemanticSearchResult[]>` — Search for entities semantically similar to a query.
<a id="member-findsimilar"></a>
- `findSimilar(graph: ReadonlyKnowledgeGraph, entityName: string, limit?: number, minSimilarity?: number): Promise<SemanticSearchResult[]>` — Find entities similar to a given entity.
<a id="member-getembeddingservice"></a>
- `getEmbeddingService(): EmbeddingService` — Get the embedding service.
<a id="member-getvectorstore"></a>
- `getVectorStore(): IVectorStore` — Get the vector store.
<a id="member-isindexed"></a>
- `isIndexed(): boolean` — Check if the index has been built.
<a id="member-getindexedcount"></a>
- `getIndexedCount(): number` — Get the number of indexed entities.
<a id="member-calculatesimilarity"></a>
- `calculateSimilarity(a: string, b: string): Promise<number>` — Calculate semantic similarity between two strings. Embeds both strings and returns their cosine similarity score (0-1). Returns 1.0 immediately for identical strings without calling the embedding service. Throws if the embedding service is not ready.
<a id="member-clearindex"></a>
- `clearIndex(): void` — Clear all indexed embeddings.
<a id="member-isavailable"></a>
- `isAvailable(): Promise<boolean>` — Check if semantic search is available.
<a id="member-getstats"></a>
- `getStats(): { indexed: boolean; indexedCount: number; provider: string; model: string; dimensions: number; }` — Get semantic search statistics.

## Examples

**In[1]:=**
```ts
const semanticSearch = new SemanticSearch(embeddingService, vectorStore);
await semanticSearch.indexAll(graph);
const results = await semanticSearch.search(graph, "machine learning");
```
*Not executed during generation.*

## See Also

[`entityToText`](entityToText.md) · [`SemanticSearchOptions`](SemanticSearchOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/SemanticSearch.ts#L129`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SemanticSearch.ts#L129)

<!-- END GENERATED -->
