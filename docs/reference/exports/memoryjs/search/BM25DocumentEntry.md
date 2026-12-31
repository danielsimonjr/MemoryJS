[MemoryJS Reference](../../index.md) / [search](index.md) / BM25DocumentEntry

# BM25DocumentEntry

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/BM25Search.ts:49`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/BM25Search.ts#L49)

**Usage**

```ts
interface BM25DocumentEntry
```

BM25 index entry for a single document.

## Import

```ts
import type { BM25DocumentEntry } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface BM25DocumentEntry
```

## Public Members

<a id="member-entityname"></a>
- `entityName: string` — Entity name
<a id="member-termfreqs"></a>
- `termFreqs: Map<string, number>` — Term frequencies in this document
<a id="member-doclength"></a>
- `docLength: number` — Total number of tokens in document

## See Also

[`BM25Config`](BM25Config.md) · [`BM25Index`](BM25Index.md) · [`BM25Search`](BM25Search.md) · [`DEFAULT_BM25_CONFIG`](DEFAULT_BM25_CONFIG.md) · [`STOPWORDS`](STOPWORDS.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/BM25Search.ts#L49`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/BM25Search.ts#L49)

<!-- END GENERATED -->
