[MemoryJS Reference](../../index.md) / [search](index.md) / createEmbeddingService

# createEmbeddingService

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/search/EmbeddingService.ts:895`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/EmbeddingService.ts#L895)

**Usage**

```ts
createEmbeddingService(config)
```

Create an embedding service based on configuration.

## Import

```ts
import { createEmbeddingService } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** config - Optional configuration override
- **Returns:** Embedding service instance, or null if provider is 'none'

## TypeScript Signatures

```ts
function createEmbeddingService(config?: Partial<EmbeddingConfig>): EmbeddingService | null
```

## See Also

[`DOCUMENT_PREFIX`](DOCUMENT_PREFIX.md) · [`EmbeddingProgressCallback`](EmbeddingProgressCallback.md) · [`l2Normalize`](l2Normalize.md) · [`LlamaCppEmbeddingOptions`](LlamaCppEmbeddingOptions.md) · [`LlamaCppEmbeddingService`](LlamaCppEmbeddingService.md) · [`LocalEmbeddingService`](LocalEmbeddingService.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EmbeddingService.ts#L895`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/EmbeddingService.ts#L895)

<!-- END GENERATED -->
