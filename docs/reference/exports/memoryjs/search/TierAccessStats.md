[MemoryJS Reference](../../index.md) / [search](index.md) / TierAccessStats

# TierAccessStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/tiered/ITieredIndex.ts:40`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/ITieredIndex.ts#L40)

**Usage**

```ts
interface TierAccessStats
```

Per-tier access counters. Reset by `ITieredIndex.clear()` and monotonically increase otherwise. Used by `ctx.diagnostics()` to report tier hit rates.

## Import

```ts
import type { TierAccessStats } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface TierAccessStats
```

## Public Members

<a id="member-hits"></a>
- `hits: number` — Successful `get` calls — value found at some tier.
<a id="member-misses"></a>
- `misses: number` — `get` calls that found nothing across every tier.
<a id="member-promotions"></a>
- `promotions: number` — Values moved from a colder tier into hot on a get hit.
<a id="member-demotions"></a>
- `demotions: number` — Values evicted from hot to a colder tier (typically LRU).
<a id="member-pertierhits"></a>
- `perTierHits: Record<string, number>` — Per-tier hit count. Names match `IIndexTier.name`.

## See Also

[`IIndexTier`](IIndexTier.md) · [`ITieredIndex`](ITieredIndex.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/tiered/ITieredIndex.ts#L40`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/tiered/ITieredIndex.ts#L40)

<!-- END GENERATED -->
