[MemoryJS Reference](../../index.md) / [search](index.md) / QUERY_PREFIX

# QUERY_PREFIX

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/search/EmbeddingService.ts:27`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EmbeddingService.ts#L27)

**Usage**

```ts
QUERY_PREFIX
```

Phase 12 Sprint 5: Prefixes for query-optimized embedding encoding.

## Import

```ts
import { QUERY_PREFIX } from '@danielsimonjr/memoryjs';
```

## Details

- These prefixes are used to distinguish between query and document embeddings, which can improve retrieval performance with asymmetric embedding models.

### TypeScript signatures

```ts
const QUERY_PREFIX: "query: "
```

## See Also

[`createEmbeddingService`](createEmbeddingService.md) · [`DOCUMENT_PREFIX`](DOCUMENT_PREFIX.md) · [`EmbeddingProgressCallback`](EmbeddingProgressCallback.md) · [`l2Normalize`](l2Normalize.md) · [`LlamaCppEmbeddingOptions`](LlamaCppEmbeddingOptions.md) · [`LlamaCppEmbeddingService`](LlamaCppEmbeddingService.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EmbeddingService.ts#L27`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EmbeddingService.ts#L27)

<!-- END GENERATED -->
