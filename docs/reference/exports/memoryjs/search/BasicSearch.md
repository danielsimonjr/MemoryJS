[MemoryJS Reference](../../index.md) / [search](index.md) / BasicSearch

# BasicSearch

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/BasicSearch.ts:19`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/BasicSearch.ts#L19)

**Usage**

```ts
new BasicSearch(storage, enableCache?, cachePressure?)
```

Performs basic text search with optional filters and caching.

## Import

```ts
import { BasicSearch } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class BasicSearch
new BasicSearch(storage: GraphStorage, enableCache?: boolean, cachePressure?: CachePressureCoordinator): BasicSearch
```

## Public Members

<a id="member-searchnodes"></a>
- `searchNodes(query: string, tags?: string[], minImportance?: number, maxImportance?: number, offset?: number, limit?: number, projectId?: string, entityType?: string): Promise<KnowledgeGraph>` — Search nodes by text query with optional filters and pagination.
<a id="member-opennodes"></a>
- `openNodes(names: string[]): Promise<KnowledgeGraph>` — Open specific nodes by name.
<a id="member-searchbydaterange"></a>
- `searchByDateRange(startDate?: string, endDate?: string, entityType?: string, tags?: string[], offset?: number, limit?: number): Promise<KnowledgeGraph>` — Search by date range with optional filters and pagination.

## See Also

[`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md) · [`BloomPreScreenerOptions`](BloomPreScreenerOptions.md) · [`BM25Config`](BM25Config.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/BasicSearch.ts#L19`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/BasicSearch.ts#L19)

<!-- END GENERATED -->
