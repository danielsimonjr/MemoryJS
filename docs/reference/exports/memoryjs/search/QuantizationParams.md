[MemoryJS Reference](../../index.md) / [search](index.md) / QuantizationParams

# QuantizationParams

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/QuantizedVectorStore.ts:22`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/QuantizedVectorStore.ts#L22)

**Usage**

```ts
interface QuantizationParams
```

Quantization parameters for a vector set.

## Import

```ts
import type { QuantizationParams } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface QuantizationParams
```

## Public Members

<a id="member-min"></a>
- `min: number` — Minimum value in the original vectors
<a id="member-max"></a>
- `max: number` — Maximum value in the original vectors
<a id="member-scale"></a>
- `scale: number` — Scale factor for quantization
<a id="member-dimension"></a>
- `dimension: number` — Dimension of vectors

## See Also

[`QuantizedSearchResult`](QuantizedSearchResult.md) · [`QuantizedVectorStore`](QuantizedVectorStore.md) · [`QuantizedVectorStoreOptions`](QuantizedVectorStoreOptions.md) · [`QuantizedVectorStoreStats`](QuantizedVectorStoreStats.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QuantizedVectorStore.ts#L22`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/QuantizedVectorStore.ts#L22)

<!-- END GENERATED -->
