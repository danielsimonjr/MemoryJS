[MemoryJS Reference](../../index.md) / [search](index.md) / createEmbeddingService

# createEmbeddingService

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/search/EmbeddingService.ts:895`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EmbeddingService.ts#L895)

**Usage**

```ts
createEmbeddingService(config?)
```

Create an embedding service based on configuration.

## Import

```ts
import { createEmbeddingService } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** config - Optional configuration override
- **Returns:** Embedding service instance, or null if provider is 'none'

### TypeScript signatures

```ts
function createEmbeddingService(config?: Partial<EmbeddingConfig>): EmbeddingService | null
```

## See Also

[`DOCUMENT_PREFIX`](DOCUMENT_PREFIX.md) · [`EmbeddingProgressCallback`](EmbeddingProgressCallback.md) · [`l2Normalize`](l2Normalize.md) · [`LlamaCppEmbeddingOptions`](LlamaCppEmbeddingOptions.md) · [`LlamaCppEmbeddingService`](LlamaCppEmbeddingService.md) · [`LocalEmbeddingService`](LocalEmbeddingService.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EmbeddingService.ts#L895`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EmbeddingService.ts#L895)

<!-- END GENERATED -->
