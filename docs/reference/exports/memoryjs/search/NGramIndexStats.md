[MemoryJS Reference](../../index.md) / [search](index.md) / NGramIndexStats

# NGramIndexStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/NGramIndex.ts:16`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/NGramIndex.ts#L16)

**Usage**

```ts
interface NGramIndexStats
```

Statistics for the NGramIndex.

## Import

```ts
import type { NGramIndexStats } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface NGramIndexStats
```

## Public Members

<a id="member-totaldocuments"></a>
- `totalDocuments: number` — Number of documents currently indexed
<a id="member-totalngrams"></a>
- `totalNgrams: number` — Total number of unique n-grams stored across all documents
<a id="member-averagengramsperdoc"></a>
- `averageNgramsPerDoc: number` — Average number of n-grams per document

## See Also

[`NGramIndex`](NGramIndex.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/NGramIndex.ts#L16`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/NGramIndex.ts#L16)

<!-- END GENERATED -->
