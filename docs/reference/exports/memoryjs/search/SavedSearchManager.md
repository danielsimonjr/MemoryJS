[MemoryJS Reference](../../index.md) / [search](index.md) / SavedSearchManager

# SavedSearchManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/SavedSearchManager.ts:22`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SavedSearchManager.ts#L22)

**Usage**

```ts
new SavedSearchManager(savedSearchesFilePath, basicSearch)
```

Manages saved search queries with usage tracking.

## Import

```ts
import { SavedSearchManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class SavedSearchManager
new SavedSearchManager(savedSearchesFilePath: string, basicSearch: BasicSearch): SavedSearchManager
```

## Public Members

<a id="member-savesearch"></a>
- `saveSearch(search: Omit<SavedSearch, 'createdAt' | 'useCount' | 'lastUsed'>): Promise<SavedSearch>` — Save a search query for later reuse.
<a id="member-listsavedsearches"></a>
- `listSavedSearches(): Promise<SavedSearch[]>` — List all saved searches.
<a id="member-getsavedsearch"></a>
- `getSavedSearch(name: string): Promise<SavedSearch | null>` — Get a specific saved search by name.
<a id="member-executesavedsearch"></a>
- `executeSavedSearch(name: string): Promise<KnowledgeGraph>` — Execute a saved search by name. Updates usage statistics (lastUsed, useCount) before executing.
<a id="member-deletesavedsearch"></a>
- `deleteSavedSearch(name: string): Promise<boolean>` — Delete a saved search.
<a id="member-updatesavedsearch"></a>
- `updateSavedSearch(name: string, updates: Partial<Omit<SavedSearch, 'name' | 'createdAt' | 'useCount' | 'lastUsed'>>): Promise<SavedSearch>` — Update a saved search. Cannot update name, createdAt, useCount, or lastUsed fields.

## See Also

[`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md) · [`BloomPreScreenerOptions`](BloomPreScreenerOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/SavedSearchManager.ts#L22`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SavedSearchManager.ts#L22)

<!-- END GENERATED -->
