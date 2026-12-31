[MemoryJS Reference](../../index.md) / [search](index.md) / SearchManager

# SearchManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/SearchManager.ts:53`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SearchManager.ts#L53)

**Usage**

```ts
new SearchManager(storage, savedSearchesFilePath, cachePressure?)
```

Provides the search operations over a knowledge graph, including node search.

## Import

```ts
import { SearchManager } from '@danielsimonjr/memoryjs';
```

## Details

- `searchNodes(query)` returns a result whose `entities` array holds the matching entities.
- Reach it through `ManagerContext.searchManager` rather than constructing it directly.

### TypeScript signatures

```ts
class SearchManager
new SearchManager(storage: GraphStorage, savedSearchesFilePath: string, cachePressure?: CachePressureCoordinator): SearchManager
```

## Public Members

<a id="member-basicsearch"></a>
- `readonly basicSearch: BasicSearch` — *Unverified: no doc comment*
<a id="member-rankedsearch"></a>
- `readonly rankedSearch: RankedSearch` — *Unverified: no doc comment*
<a id="member-booleansearcher"></a>
- `readonly booleanSearcher: BooleanSearch` — *Unverified: no doc comment*
<a id="member-fuzzysearcher"></a>
- `readonly fuzzySearcher: FuzzySearch` — *Unverified: no doc comment*
<a id="member-searchsuggestions"></a>
- `readonly searchSuggestions: SearchSuggestions` — *Unverified: no doc comment*
<a id="member-savedsearchmanager"></a>
- `readonly savedSearchManager: SavedSearchManager` — *Unverified: no doc comment*
<a id="member-queryestimator"></a>
- `readonly queryEstimator: QueryCostEstimator` — *Unverified: no doc comment*
<a id="member-explainplan"></a>
- `explainPlan(query: string): ExplainPlanResult` — Build and render the execution plan that `SearchManager` would use for a given query. Useful for debugging slow queries and surfacing the plan choices in the CLI. Reuses the existing `QueryAnalyzer` -> `QueryPlanner` pipeline; does not introduce a parallel plan model. The returned `json` is the same `QueryPlan` shape consumed by the rest of the search subsystem.
<a id="member-setaccesstracker"></a>
- `setAccessTracker(tracker: AccessTracker): void` — Set the AccessTracker for optional access tracking. When set, search methods can track access to returned entities.
<a id="member-clearallcaches"></a>
- `clearAllCaches(): void` — Phase 4 Sprint 5: Clear all search caches. Clears caches in all search types: fuzzy, boolean, and ranked token cache. Call this when the graph has been modified to ensure fresh results.
<a id="member-clearfuzzycache"></a>
- `clearFuzzyCache(): void` — Phase 4 Sprint 5: Clear fuzzy search cache.
<a id="member-clearbooleancache"></a>
- `clearBooleanCache(): void` — Phase 4 Sprint 5: Clear boolean search cache.
<a id="member-clearrankedcache"></a>
- `clearRankedCache(): void` — Phase 4 Sprint 5: Clear ranked search token cache.
<a id="member-searchnodes"></a>
- `searchNodes(query: string, tagsOrOptions?: string[] | SearchOptionsWithTracking, minImportance?: number, maxImportance?: number, options?: SearchOptionsWithTracking): Promise<KnowledgeGraph>` — Perform a simple text-based search across entity names, observations, and types.
<a id="member-opennodes"></a>
- `openNodes(names: string[]): Promise<KnowledgeGraph>` — Open specific nodes by name.
<a id="member-searchbydaterange"></a>
- `searchByDateRange(startDate?: string, endDate?: string, entityType?: string, tags?: string[]): Promise<KnowledgeGraph>` — Search entities by date range.
<a id="member-searchnodesranked"></a>
- `searchNodesRanked(query: string, tags?: string[], minImportance?: number, maxImportance?: number, limit?: number): Promise<SearchResult[]>` — Perform TF-IDF ranked search with relevance scoring. Uses Term Frequency-Inverse Document Frequency algorithm to rank results by relevance to the query. Results are sorted by score (highest first). This is ideal for finding the most relevant entities for a search query. Shared implementation of the two `searchNodesRanked` overloads.
- `searchNodesRanked(query: string, options: SearchOptionsWithTracking): Promise<KnowledgeGraph>` — *Overload*
<a id="member-booleansearch"></a>
- `booleanSearch(query: string, tagsOrOptions?: string[] | SearchOptionsWithTracking, minImportance?: number, maxImportance?: number): Promise<KnowledgeGraph>` — Perform boolean search with AND, OR, NOT operators.
<a id="member-fuzzysearch"></a>
- `fuzzySearch(query: string, thresholdOrOptions?: number | SearchOptionsWithTracking, tags?: string[], minImportance?: number, maxImportance?: number): Promise<KnowledgeGraph>` — Perform fuzzy search with Levenshtein distance-based typo tolerance.
<a id="member-getsearchsuggestions"></a>
- `getSearchSuggestions(query: string, maxSuggestions?: number): Promise<string[]>` — Get search suggestions for a query.
<a id="member-savesearch"></a>
- `saveSearch(search: Omit<SavedSearch, 'createdAt' | 'useCount' | 'lastUsed'>): Promise<SavedSearch>` — Save a search query for later reuse.
<a id="member-listsavedsearches"></a>
- `listSavedSearches(): Promise<SavedSearch[]>` — List all saved searches.
<a id="member-getsavedsearch"></a>
- `getSavedSearch(name: string): Promise<SavedSearch | null>` — Get a saved search by name.
<a id="member-executesavedsearch"></a>
- `executeSavedSearch(name: string): Promise<KnowledgeGraph>` — Execute a saved search by name.
<a id="member-deletesavedsearch"></a>
- `deleteSavedSearch(name: string): Promise<boolean>` — Delete a saved search.
<a id="member-updatesavedsearch"></a>
- `updateSavedSearch(name: string, updates: Partial<Omit<SavedSearch, 'name' | 'createdAt' | 'useCount' | 'lastUsed'>>): Promise<SavedSearch>` — Update a saved search.
<a id="member-autosearch"></a>
- `autoSearch(query: string, limit?: number): Promise<AutoSearchResult>` — Automatically select and execute the best search method based on query analysis.
<a id="member-getsearchcostestimates"></a>
- `getSearchCostEstimates(query: string): Promise<QueryCostEstimate[]>` — Get cost estimates for all search methods.
<a id="member-getqueryestimator"></a>
- `getQueryEstimator(): QueryCostEstimator` — Phase 10 Sprint 4: Get the query cost estimator instance.
<a id="member-searchbytime"></a>
- `searchByTime(query: string, options?: TemporalSearchOptions): Promise<Entity[]>` — Feature 3 (Must-Have): Search entities by a natural language time expression. Parses the query with the in-repo English date parser and returns entities whose `createdAt` or `lastModified` timestamp falls within the resolved range. Returns an empty array if the expression cannot be parsed.

## Examples

### Search nodes

**In[1]:=**
```ts
import { ManagerContext } from '@danielsimonjr/memoryjs';

const ctx = new ManagerContext({ storagePath: 'memory.jsonl', storageType: 'jsonl' });
await ctx.entityManager.createEntities([
  { name: 'TypeScript', entityType: 'language', observations: ['A typed superset of JavaScript'], importance: 8 },
  { name: 'Node.js', entityType: 'runtime', observations: ['JavaScript runtime built on V8'] },
]);
const matches = await ctx.searchManager.searchNodes('runtime');
matches.entities.map((e) => e.name);
await ctx.closeAsync();
```
**Out[1]=**
```text
["Node.js"]
```

## See Also

[`ManagerContext.searchManager`](../core/ManagerContext.md#member-searchmanager) · [`SearchManager.searchNodes`](SearchManager.md#member-searchnodes) · [`EntityManager`](../core/EntityManager.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/SearchManager.ts#L53`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SearchManager.ts#L53)

<!-- END GENERATED -->
