[MemoryJS Reference](../../index.md) / [search](index.md) / RankedSearch

# RankedSearch

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/RankedSearch.ts:87`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/RankedSearch.ts#L87)

**Usage**

```ts
new RankedSearch(storage, storageDir?, cachePressure?, cacheName?)
```

Performs TF-IDF ranked search with optional pre-calculated indexes.

## Import

```ts
import { RankedSearch } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class RankedSearch
new RankedSearch(storage: IGraphStorage, storageDir?: string, cachePressure?: CachePressureCoordinator, cacheName?: string): RankedSearch
```

## Public Members

<a id="member-name"></a>
- `readonly name: string` — *Unverified: no doc comment*
<a id="member-dispose"></a>
- `dispose(): void` — Unsubscribe from storage events. The instance remains usable — cache invalidation reverts to the legacy count + namesKey comparison so searches after a dispose never serve tokens for a changed entity set.
<a id="member-setgraphprior"></a>
- `setGraphPrior(prior: GraphRankPrior | null, boost?: number): void` — Attach (or detach) a graph-connectivity prior for score boosting. When both a prior and a positive boost are set, `searchNodesRanked` multiplies each result's score by `(1 + boost * normalizedPageRank)` and re-sorts. A boost of 0 (the default) disables the behavior entirely.
<a id="member-cleartokencache"></a>
- `clearTokenCache(): void` — Phase 4 Sprint 2: Clear the fallback token cache. Called when graph changes are detected or explicitly by external code.
<a id="member-currententries"></a>
- `currentEntries(): number` — Tokenized-document entry count for cache-pressure coordination.
<a id="member-evictto"></a>
- `evictTo(targetEntries: number): void` — Evict oldest tokenized documents using Map insertion order.
<a id="member-getindexhealth"></a>
- `getIndexHealth(): IndexHealthSnapshot` — Surface the underlying TF-IDF index manager's health. Returns a 'not configured' snapshot when no storageDir was provided to the constructor (in which case there is no on-disk TF-IDF index).
<a id="member-buildindex"></a>
- `buildIndex(): Promise<void>` — Initialize and build the TF-IDF index for fast searches. Should be called after graph changes to keep index up-to-date.
<a id="member-updateindex"></a>
- `updateIndex(changedEntityNames: Set<string>): Promise<void>` — Update the index incrementally after entity changes.
<a id="member-searchnodesranked"></a>
- `searchNodesRanked(query: string, tags?: string[], minImportance?: number, maxImportance?: number, limit?: number, projectId?: string): Promise<SearchResult[]>` — Search with TF-IDF relevance ranking. Uses pre-calculated index if available, falls back to on-the-fly calculation.

## See Also

[`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md) · [`BloomPreScreenerOptions`](BloomPreScreenerOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/RankedSearch.ts#L87`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/RankedSearch.ts#L87)

<!-- END GENERATED -->
