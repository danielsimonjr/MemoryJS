[MemoryJS Reference](../../index.md) / [search](index.md) / BM25Index

# BM25Index

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/BM25Search.ts:61`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/BM25Search.ts#L61)

**Usage**

```ts
interface BM25Index
```

BM25 index structure.

## Import

```ts
import type { BM25Index } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface BM25Index
```

## Public Members

<a id="member-documents"></a>
- `documents: Map<string, BM25DocumentEntry>` — Document entries keyed by entity name
<a id="member-documentfrequency"></a>
- `documentFrequency: Map<string, number>` — Document frequency for each term (number of docs containing term)
<a id="member-avgdoclength"></a>
- `avgDocLength: number` — Average document length
<a id="member-totaldocs"></a>
- `totalDocs: number` — Total number of documents

## See Also

[`BM25Config`](BM25Config.md) · [`BM25DocumentEntry`](BM25DocumentEntry.md) · [`BM25Search`](BM25Search.md) · [`DEFAULT_BM25_CONFIG`](DEFAULT_BM25_CONFIG.md) · [`STOPWORDS`](STOPWORDS.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/BM25Search.ts#L61`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/BM25Search.ts#L61)

<!-- END GENERATED -->
