[MemoryJS Reference](../../index.md) / [search](index.md) / QuantizedVectorStoreStats

# QuantizedVectorStoreStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/QuantizedVectorStore.ts:36`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QuantizedVectorStore.ts#L36)

**Usage**

```ts
interface QuantizedVectorStoreStats
```

Statistics for the quantized vector store.

## Import

```ts
import type { QuantizedVectorStoreStats } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface QuantizedVectorStoreStats
```

## Public Members

<a id="member-vectorcount"></a>
- `vectorCount: number` — Number of stored vectors
<a id="member-dimension"></a>
- `dimension: number` — Vector dimension
<a id="member-fullprecisionbytes"></a>
- `fullPrecisionBytes: number` — Full precision memory usage (bytes)
<a id="member-quantizedbytes"></a>
- `quantizedBytes: number` — Quantized memory usage (bytes)
<a id="member-memoryreductionratio"></a>
- `memoryReductionRatio: number` — Memory reduction ratio
<a id="member-avgquantizationerror"></a>
- `avgQuantizationError: number` — Average quantization error

## See Also

[`QuantizationParams`](QuantizationParams.md) · [`QuantizedSearchResult`](QuantizedSearchResult.md) · [`QuantizedVectorStore`](QuantizedVectorStore.md) · [`QuantizedVectorStoreOptions`](QuantizedVectorStoreOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QuantizedVectorStore.ts#L36`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QuantizedVectorStore.ts#L36)

<!-- END GENERATED -->
