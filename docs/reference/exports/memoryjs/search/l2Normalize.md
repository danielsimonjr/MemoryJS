[MemoryJS Reference](../../index.md) / [search](index.md) / l2Normalize

# l2Normalize

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/search/EmbeddingService.ts:53`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EmbeddingService.ts#L53)

**Usage**

```ts
l2Normalize(vector)
```

Phase 12 Sprint 5: L2 normalize a vector for cosine similarity.

## Import

```ts
import { l2Normalize } from '@danielsimonjr/memoryjs';
```

## Details

- Normalizes a vector to unit length (magnitude 1), which is required for accurate cosine similarity calculations.
- **Param:** vector - Input vector to normalize
- **Returns:** L2 normalized vector

### TypeScript signatures

```ts
function l2Normalize(vector: number[]): number[]
```

## Examples

**In[1]:=**
```ts
const normalized = l2Normalize([3, 4]); // [0.6, 0.8]
```
*Not executed during generation.*

## See Also

[`createEmbeddingService`](createEmbeddingService.md) · [`DOCUMENT_PREFIX`](DOCUMENT_PREFIX.md) · [`EmbeddingProgressCallback`](EmbeddingProgressCallback.md) · [`LlamaCppEmbeddingOptions`](LlamaCppEmbeddingOptions.md) · [`LlamaCppEmbeddingService`](LlamaCppEmbeddingService.md) · [`LocalEmbeddingService`](LocalEmbeddingService.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EmbeddingService.ts#L53`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EmbeddingService.ts#L53)

<!-- END GENERATED -->
