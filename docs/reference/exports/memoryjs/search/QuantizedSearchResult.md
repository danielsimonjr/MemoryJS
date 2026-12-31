[MemoryJS Reference](../../index.md) / [search](index.md) / QuantizedSearchResult

# QuantizedSearchResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/QuantizedVectorStore.ts:54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QuantizedVectorStore.ts#L54)

**Usage**

```ts
interface QuantizedSearchResult
```

Search result from quantized vector store.

## Import

```ts
import type { QuantizedSearchResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface QuantizedSearchResult
```

## Public Members

<a id="member-id"></a>
- `id: string` — Entity ID
<a id="member-similarity"></a>
- `similarity: number` — Similarity score (0-1)
<a id="member-quantized"></a>
- `quantized: boolean` — Whether result used quantized computation

## See Also

[`QuantizationParams`](QuantizationParams.md) · [`QuantizedVectorStore`](QuantizedVectorStore.md) · [`QuantizedVectorStoreOptions`](QuantizedVectorStoreOptions.md) · [`QuantizedVectorStoreStats`](QuantizedVectorStoreStats.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QuantizedVectorStore.ts#L54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QuantizedVectorStore.ts#L54)

<!-- END GENERATED -->
