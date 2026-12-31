[MemoryJS Reference](../../index.md) / [search](index.md) / EmbeddingProgressCallback

# EmbeddingProgressCallback

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/search/EmbeddingService.ts:33`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EmbeddingService.ts#L33)

**Usage**

```ts
type EmbeddingProgressCallback
```

Phase 12 Sprint 5: Callback for batch embedding progress.

## Import

```ts
import type { EmbeddingProgressCallback } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type EmbeddingProgressCallback = (progress: {
  current: number;
  total: number;
  percentage: number;
}) => void;
```

## See Also

[`createEmbeddingService`](createEmbeddingService.md) · [`DOCUMENT_PREFIX`](DOCUMENT_PREFIX.md) · [`l2Normalize`](l2Normalize.md) · [`LlamaCppEmbeddingOptions`](LlamaCppEmbeddingOptions.md) · [`LlamaCppEmbeddingService`](LlamaCppEmbeddingService.md) · [`LocalEmbeddingService`](LocalEmbeddingService.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EmbeddingService.ts#L33`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EmbeddingService.ts#L33)

<!-- END GENERATED -->
