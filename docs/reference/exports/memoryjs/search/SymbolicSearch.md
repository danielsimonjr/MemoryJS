[MemoryJS Reference](../../index.md) / [search](index.md) / SymbolicSearch

# SymbolicSearch

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/SymbolicSearch.ts:18`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SymbolicSearch.ts#L18)

**Usage**

```ts
new SymbolicSearch()
```

Filters entities using structured metadata predicates (tags, types, dates, importance, hierarchy).

## Import

```ts
import { SymbolicSearch } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class SymbolicSearch
new SymbolicSearch(): SymbolicSearch
```

## Public Members

<a id="member-search"></a>
- `search(entities: readonly Entity[], filters: SymbolicFilters): SymbolicResult[]` — Filter entities using AND-combined metadata predicates.
<a id="member-bytag"></a>
- `byTag(entities: readonly Entity[], tag: string): Entity[]` — Get entities matching a specific tag.
<a id="member-bytype"></a>
- `byType(entities: readonly Entity[], entityType: string): Entity[]` — Get entities of a specific type.
<a id="member-byimportance"></a>
- `byImportance(entities: readonly Entity[], min: number, max: number): Entity[]` — Get entities within importance range.

## See Also

[`SymbolicResult`](SymbolicResult.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/SymbolicSearch.ts#L18`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SymbolicSearch.ts#L18)

<!-- END GENERATED -->
