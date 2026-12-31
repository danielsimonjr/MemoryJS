[MemoryJS Reference](../../index.md) / [search](index.md) / BM25Config

# BM25Config

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/BM25Search.ts:75`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/BM25Search.ts#L75)

**Usage**

```ts
interface BM25Config
```

BM25 configuration parameters.

## Import

```ts
import type { BM25Config } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface BM25Config
```

## Public Members

<a id="member-k1"></a>
- `k1: number` — Term frequency saturation parameter (default: 1.2)
<a id="member-b"></a>
- `b: number` — Length normalization parameter (default: 0.75)

## See Also

[`BM25DocumentEntry`](BM25DocumentEntry.md) · [`BM25Index`](BM25Index.md) · [`BM25Search`](BM25Search.md) · [`DEFAULT_BM25_CONFIG`](DEFAULT_BM25_CONFIG.md) · [`STOPWORDS`](STOPWORDS.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/BM25Search.ts#L75`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/BM25Search.ts#L75)

<!-- END GENERATED -->
