[MemoryJS Reference](../../index.md) / [search](index.md) / SearchFilterChain

# SearchFilterChain

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/SearchFilterChain.ts:112`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SearchFilterChain.ts#L112)

**Usage**

```ts
new SearchFilterChain()
```

Centralized filter chain for all search implementations. Ensures consistent filtering behavior across search types.

## Import

```ts
import { SearchFilterChain } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class SearchFilterChain
new SearchFilterChain(): SearchFilterChain
```

## Public Members

<a id="member-static-publishedancestorsofdraftheads"></a>
- `static publishedAncestorsOfDraftHeads(entities: readonly Entity[]): ReadonlySet<string>` — Names of the nearest published ancestor of a head whose effective status is `draft`. Undefined `lifecycleStatus` counts as published. An archived or draft ancestor is skipped. The walk follows `parentEntityName`. A head that is not a draft adds nothing.
<a id="member-static-applyfilters"></a>
- `static applyFilters(entities: readonly Entity[], filters: SearchFilters, versionContext?: SearchFilterVersionContext): Entity[]` — Applies all filters to an array of entities. Entities must pass ALL specified filters to be included.
<a id="member-static-creatematcher"></a>
- `static createMatcher(filters: SearchFilters, corpusEntities?: readonly Entity[], versionContext?: SearchFilterVersionContext): (entity: Entity) => boolean` — Create a reusable per-entity predicate with pre-resolved filter state and lazy draft-head ancestor resolution. Ideal when scoring a selective subset of candidate entities (e.g., from an inverted posting list) without pre-filtering the entire corpus.
<a id="member-static-filterandpaginatematching"></a>
- `static filterAndPaginateMatching(entities: readonly Entity[], filters: SearchFilters, pagination: ValidatedPagination, extraPredicate?: (entity: Entity) => boolean, versionContext?: SearchFilterVersionContext): Entity[]` — Filter and paginate entities in a single pass with an optional extra predicate and early termination once the requested page window is filled. Evaluates cheap metadata filters before `extraPredicate`, and computes draft-head published ancestors lazily only when a matching superseded entity is encountered.
<a id="member-static-entitypassesfilters"></a>
- `static entityPassesFilters(entity: Entity, filters: SearchFilters, normalizedSearchTags?: string[], visibleSupersededNames?: ReadonlySet<string>): boolean` — Checks if an entity passes all active filters. Short-circuits on first failing filter for performance.
<a id="member-static-hasactivefilters"></a>
- `static hasActiveFilters(filters: SearchFilters): boolean` — Checks if any filters are actually specified. Used for early return optimization.
<a id="member-static-validatepagination"></a>
- `static validatePagination(offset?: number, limit?: number): ValidatedPagination` — Validates and returns pagination parameters. Delegates to paginationUtils.validatePagination.
<a id="member-static-paginate"></a>
- `static paginate(entities: Entity[], pagination: ValidatedPagination): Entity[]` — Applies pagination to a filtered result set.
<a id="member-static-filterandpaginate"></a>
- `static filterAndPaginate(entities: Entity[], filters: SearchFilters, offset?: number, limit?: number): Entity[]` — Convenience method to apply both filters and pagination in one call.
<a id="member-static-filterbytags"></a>
- `static filterByTags(entities: Entity[], tags?: string[]): Entity[]` — Applies tag filter only. Useful when other filters are handled separately.
<a id="member-static-filterbyimportance"></a>
- `static filterByImportance(entities: Entity[], minImportance?: number, maxImportance?: number): Entity[]` — Applies importance filter only. Useful when other filters are handled separately.

## Examples

**In[1]:=**
```ts
const filters: SearchFilters = { tags: ['important'], minImportance: 5 };
const filtered = SearchFilterChain.applyFilters(entities, filters);
const pagination = SearchFilterChain.validatePagination(0, 50);
const result = SearchFilterChain.paginate(filtered, pagination);
```
*Not executed during generation.*

## See Also

[`SearchFilters`](SearchFilters.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/SearchFilterChain.ts#L112`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SearchFilterChain.ts#L112)

<!-- END GENERATED -->
