[MemoryJS Reference](../../index.md) / [search](index.md) / BooleanSearch

# BooleanSearch

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/BooleanSearch.ts:56`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/BooleanSearch.ts#L56)

**Usage**

```ts
new BooleanSearch(storage, cachePressure?)
```

Performs boolean search with query parsing and AST evaluation.

## Import

```ts
import { BooleanSearch } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class BooleanSearch
new BooleanSearch(storage: GraphStorage, cachePressure?: CachePressureCoordinator): BooleanSearch
```

## Public Members

<a id="member-name"></a>
- `readonly name: "search-boolean"` — *Unverified: no doc comment*
<a id="member-clearcache"></a>
- `clearCache(): void` — Phase 4 Sprint 4: Clear all caches.
<a id="member-currententries"></a>
- `currentEntries(): number` — Combined AST + result entry count for cache-pressure coordination.
<a id="member-evictto"></a>
- `evictTo(targetEntries: number): void` — Drop oldest result entries, then oldest parsed ASTs, to reach a target.
<a id="member-booleansearch"></a>
- `booleanSearch(query: string, tags?: string[], minImportance?: number, maxImportance?: number, offset?: number, limit?: number, projectId?: string): Promise<KnowledgeGraph>` — Boolean search with support for AND, OR, NOT operators, field-specific queries, and pagination. Phase 4 Sprint 4: Implements AST caching and result caching for repeated queries. Query syntax examples: - "alice AND programming" - Both terms must match - "type:person OR type:organization" - Either type matches - "NOT archived" - Exclude archived items - "name:alice AND (observation:coding OR observation:teaching)"

## See Also

[`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md) · [`BloomPreScreenerOptions`](BloomPreScreenerOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/BooleanSearch.ts#L56`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/BooleanSearch.ts#L56)

<!-- END GENERATED -->
