[MemoryJS Reference](../../index.md) / [search](index.md) / QuantizedVectorStore

# QuantizedVectorStore

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/QuantizedVectorStore.ts:103`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QuantizedVectorStore.ts#L103)

**Usage**

```ts
new QuantizedVectorStore(options?)
```

Quantized Vector Store with 8-bit scalar quantization.

## Import

```ts
import { QuantizedVectorStore } from '@danielsimonjr/memoryjs';
```

## Details

- Provides 4x memory reduction while maintaining >95% accuracy using asymmetric similarity computation.

### TypeScript signatures

```ts
class QuantizedVectorStore
new QuantizedVectorStore(options?: QuantizedVectorStoreOptions): QuantizedVectorStore
```

## Public Members

<a id="member-add"></a>
- `add(id: string, vector: number[]): void` — Add a vector to the store.
<a id="member-remove"></a>
- `remove(id: string): boolean` — Remove a vector from the store.
<a id="member-has"></a>
- `has(id: string): boolean` — Check if a vector exists.
<a id="member-get"></a>
- `get(id: string): number[] | undefined` — Get a vector (dequantized if necessary).
<a id="member-search"></a>
- `search(query: number[], k: number): QuantizedSearchResult[]` — Search for similar vectors. The k rule is the rule of `InMemoryVectorStore.search`. A k of 0, a negative k or NaN gives no results. A fractional k rounds down. A k larger than the store gives every vector.
<a id="member-computesimilarity"></a>
- `computeSimilarity(query: number[], id: string): number | undefined` — Compute similarity between a query and specific entity.
<a id="member-quantize"></a>
- `quantize(): void` — Force quantization of all vectors.
<a id="member-getstats"></a>
- `getStats(): QuantizedVectorStoreStats` — Get store statistics.
<a id="member-isusingquantization"></a>
- `isUsingQuantization(): boolean` — Check if store is currently using quantization.
<a id="member-size"></a>
- `size(): number` — Get the number of stored vectors.
<a id="member-clear"></a>
- `clear(): void` — Clear all vectors from the store.
<a id="member-export"></a>
- `export(): Map<string, number[]>` — Export all vectors.
<a id="member-import"></a>
- `import(vectors: Map<string, number[]>, quantize?: boolean): void` — Import vectors from a map.

## Examples

**In[1]:=**
```ts
const store = new QuantizedVectorStore();

// Add vectors
store.add('entity1', [0.1, 0.2, 0.3, ...]);
store.add('entity2', [0.4, 0.5, 0.6, ...]);

// Search
const results = store.search([0.15, 0.25, 0.35, ...], 10);

// Get stats
const stats = store.getStats();
console.log(`Memory reduction: ${stats.memoryReductionRatio}x`);
```
*Not executed during generation.*

## See Also

[`QuantizationParams`](QuantizationParams.md) · [`QuantizedSearchResult`](QuantizedSearchResult.md) · [`QuantizedVectorStoreOptions`](QuantizedVectorStoreOptions.md) · [`QuantizedVectorStoreStats`](QuantizedVectorStoreStats.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QuantizedVectorStore.ts#L103`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QuantizedVectorStore.ts#L103)

<!-- END GENERATED -->
