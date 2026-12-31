[MemoryJS Reference](../../index.md) / [search](index.md) / ViewDefinition

# ViewDefinition

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/MaterializedViews.ts:42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/MaterializedViews.ts#L42)

**Usage**

```ts
interface ViewDefinition
```

A registered view's stable identifier and its filter predicate.

## Import

```ts
import type { ViewDefinition } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ViewDefinition
```

## Public Members

<a id="member-name"></a>
- `name: string` — Stable name — used as the lookup key in `query()` and the invalidation broadcast.
<a id="member-filters"></a>
- `filters: SearchFilters` — Filter predicate. Identical to what `SearchFilterChain.applyFilters` accepts.

## See Also

[`MaterializedViewsManager`](MaterializedViewsManager.md) · [`ViewSnapshot`](ViewSnapshot.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/MaterializedViews.ts#L42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/MaterializedViews.ts#L42)

<!-- END GENERATED -->
