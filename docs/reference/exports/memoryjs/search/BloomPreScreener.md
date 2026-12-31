[MemoryJS Reference](../../index.md) / [search](index.md) / BloomPreScreener

# BloomPreScreener

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/BloomPreScreener.ts:45`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/BloomPreScreener.ts#L45)

**Usage**

```ts
new BloomPreScreener(storage, options?)
```

Pre-screener that maintains a per-entity term filter plus per-type and per-tag global filters. The intent is to make `mayContainQuery` cheap enough to call before any fuzzy or semantic search.

## Import

```ts
import { BloomPreScreener } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class BloomPreScreener
new BloomPreScreener(storage: GraphStorage, options?: BloomPreScreenerOptions): BloomPreScreener
```

## Public Members

<a id="member-isbuilt"></a>
- `isBuilt(): boolean` — Whether `build()` has been called.
<a id="member-build"></a>
- `build(): Promise<void>` — Materialise filters against the current graph. Cost is O(n * k) where n = entity count and k = average tokens per entity. Cheap relative to running fuzzy/semantic on every query.
<a id="member-intersectcandidates"></a>
- `intersectCandidates(query: string): string[]` — Return the candidate entity names whose per-entity filter says all query terms MIGHT be present. Throws if `build()` hasn't run yet.
<a id="member-mayhavetype"></a>
- `mayHaveType(entityType: string): boolean` — Test whether a type appears in the global type filter.
<a id="member-mayhavetag"></a>
- `mayHaveTag(tag: string): boolean` — Test whether a tag appears in the global tag filter.
<a id="member-clear"></a>
- `clear(): void` — Drop every filter; next query throws unless `build()` runs again.
<a id="member-snapshot"></a>
- `snapshot(): { entityCount: number; typeFilterParams: ReturnType<BloomFilter['parameters']> | null; tagFilterParams: ReturnType<BloomFilter['parameters']> | null; }` — Internal-state snapshot for diagnostics and tests.

## See Also

[`BloomPreScreenerOptions`](BloomPreScreenerOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BM25Config`](BM25Config.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/BloomPreScreener.ts#L45`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/BloomPreScreener.ts#L45)

<!-- END GENERATED -->
