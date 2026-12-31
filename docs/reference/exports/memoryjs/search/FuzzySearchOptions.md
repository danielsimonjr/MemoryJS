[MemoryJS Reference](../../index.md) / [search](index.md) / FuzzySearchOptions

# FuzzySearchOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/FuzzySearch.ts:114`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/FuzzySearch.ts#L114)

**Usage**

```ts
interface FuzzySearchOptions
```

Options for FuzzySearch constructor.

## Import

```ts
import type { FuzzySearchOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface FuzzySearchOptions
```

## Public Members

<a id="member-useworkerpool"></a>
- `useWorkerPool?: boolean` — Whether to use worker pool for parallel processing. Set to false for testing or when workers are not available. Default: true
<a id="member-ngramindex"></a>
- `ngramIndex?: NGramIndex` — Optional NGramIndex used only with approximatePrefilter enabled.
<a id="member-approximateprefilter"></a>
- `approximatePrefilter?: boolean` — Allow n-gram/Bloom candidate rejection, which can lose valid fuzzy matches. Default false: exact recall is retained even when indexes are attached.
<a id="member-ngramthreshold"></a>
- `ngramThreshold?: number` — Jaccard similarity threshold used when querying the NGramIndex prefilter. Lower values allow more candidates through (safer, less filtering). Default: 0.1
<a id="member-cachepressure"></a>
- `cachePressure?: CachePressureCoordinator` — Optional global cache-pressure coordinator supplied by ManagerContext.

## See Also

[`FuzzySearch`](FuzzySearch.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/FuzzySearch.ts#L114`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/FuzzySearch.ts#L114)

<!-- END GENERATED -->
