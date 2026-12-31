[MemoryJS Reference](../../index.md) / [search](index.md) / BloomPreScreenerOptions

# BloomPreScreenerOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/BloomPreScreener.ts:24`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/BloomPreScreener.ts#L24)

**Usage**

```ts
interface BloomPreScreenerOptions
```

Pre-screen options.

## Import

```ts
import type { BloomPreScreenerOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface BloomPreScreenerOptions
```

## Public Members

<a id="member-capacity"></a>
- `capacity?: number` — Expected entity count for filter sizing (default: 10_000).
<a id="member-falsepositiverate"></a>
- `falsePositiveRate?: number` — Target false-positive rate (default: 0.01).
<a id="member-minqueryterm"></a>
- `minQueryTerm?: number` — Skip terms shorter than this when querying (default: 3).

## See Also

[`BloomPreScreener`](BloomPreScreener.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BM25Config`](BM25Config.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/BloomPreScreener.ts#L24`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/BloomPreScreener.ts#L24)

<!-- END GENERATED -->
