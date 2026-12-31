[MemoryJS Reference](../../index.md) / [search](index.md) / QuantizedVectorStoreOptions

# QuantizedVectorStoreOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/QuantizedVectorStore.ts:66`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QuantizedVectorStore.ts#L66)

**Usage**

```ts
interface QuantizedVectorStoreOptions
```

Configuration options for QuantizedVectorStore.

## Import

```ts
import type { QuantizedVectorStoreOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface QuantizedVectorStoreOptions
```

## Public Members

<a id="member-asymmetric"></a>
- `asymmetric?: boolean` — Use asymmetric similarity (query in full precision)
<a id="member-minvectorsforquantization"></a>
- `minVectorsForQuantization?: number` — Minimum vectors before enabling quantization
<a id="member-trackaccuracy"></a>
- `trackAccuracy?: boolean` — Enable accuracy tracking

## See Also

[`QuantizationParams`](QuantizationParams.md) · [`QuantizedSearchResult`](QuantizedSearchResult.md) · [`QuantizedVectorStore`](QuantizedVectorStore.md) · [`QuantizedVectorStoreStats`](QuantizedVectorStoreStats.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QuantizedVectorStore.ts#L66`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QuantizedVectorStore.ts#L66)

<!-- END GENERATED -->
