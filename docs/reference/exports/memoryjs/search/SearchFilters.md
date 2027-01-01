[MemoryJS Reference](../../index.md) / [search](index.md) / SearchFilters

# SearchFilters

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/SearchFilterChain.ts:65`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SearchFilterChain.ts#L65)

**Usage**

```ts
interface SearchFilters
```

Search filter configuration options. All filters are optional - entities pass if filter is not specified.

## Import

```ts
import type { SearchFilters } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SearchFilters
```

## Public Members

<a id="member-tags"></a>
- `tags?: string[]` — Tags to filter by (any match)
<a id="member-minimportance"></a>
- `minImportance?: number` — Minimum importance (0-10, inclusive)
<a id="member-maximportance"></a>
- `maxImportance?: number` — Maximum importance (0-10, inclusive)
<a id="member-entitytype"></a>
- `entityType?: string` — Entity type to filter by (exact match)
<a id="member-createdafter"></a>
- `createdAfter?: string` — Created after date (ISO 8601, inclusive)
<a id="member-createdbefore"></a>
- `createdBefore?: string` — Created before date (ISO 8601, inclusive)
<a id="member-modifiedafter"></a>
- `modifiedAfter?: string` — Modified after date (ISO 8601, inclusive)
<a id="member-modifiedbefore"></a>
- `modifiedBefore?: string` — Modified before date (ISO 8601, inclusive)
<a id="member-projectid"></a>
- `projectId?: string` — Project scope (exact match). Undefined = match all projects.
<a id="member-includesuperseded"></a>
- `includeSuperseded?: boolean` — Include superseded entity versions (isLatest=false). Default false.
<a id="member-lifecyclestatus"></a>
- `lifecycleStatus?: readonly EntityStatus[]` — Allowed entity lifecycle statuses. When omitted, defaults to `['published']` — drafts and archived entities are excluded from search results unless the caller opts in. Pass `['draft', 'published', 'archived']` to include everything.

## See Also

[`SearchFilterChain`](SearchFilterChain.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/SearchFilterChain.ts#L65`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SearchFilterChain.ts#L65)

<!-- END GENERATED -->
