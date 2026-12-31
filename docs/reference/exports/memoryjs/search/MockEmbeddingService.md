[MemoryJS Reference](../../index.md) / [search](index.md) / MockEmbeddingService

# MockEmbeddingService

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/EmbeddingService.ts:778`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/EmbeddingService.ts#L778)

**Usage**

```ts
new MockEmbeddingService(dimensions)
```

Mock Embedding Service for testing

## Import

```ts
import { MockEmbeddingService } from '@danielsimonjr/memoryjs';
```

## Details

- Generates deterministic mock embeddings for testing purposes. Useful for unit tests that don't need real embeddings. Phase 12 Sprint 5: Added mode parameter and progress callback support.

## TypeScript Signatures

```ts
class MockEmbeddingService
new MockEmbeddingService(dimensions?: number): MockEmbeddingService
```

## Public Members

<a id="member-dimensions"></a>
- `readonly dimensions: number` — Number of dimensions in the embedding vectors
<a id="member-provider"></a>
- `readonly provider: "mock"` — Provider name for identification
<a id="member-model"></a>
- `readonly model: "mock-model"` — Model name being used
<a id="member-isready"></a>
- `isReady(): Promise<boolean>` — Check if the service is ready.
<a id="member-embed"></a>
- `embed(text: string, mode?: EmbeddingMode): Promise<number[]>` — Generate a deterministic mock embedding for a text.
<a id="member-embedbatch"></a>
- `embedBatch(texts: string[], mode?: EmbeddingMode): Promise<number[][]>` — Generate mock embeddings for multiple texts.
<a id="member-embedbatchwithprogress"></a>
- `embedBatchWithProgress(texts: string[], mode?: EmbeddingMode, onProgress?: EmbeddingProgressCallback): Promise<number[][]>` — Generate mock embeddings with progress callback support.  Phase 12 Sprint 5: Added for tracking progress on large batch operations.

## See Also

[`createEmbeddingService`](createEmbeddingService.md) · [`DOCUMENT_PREFIX`](DOCUMENT_PREFIX.md) · [`EmbeddingProgressCallback`](EmbeddingProgressCallback.md) · [`l2Normalize`](l2Normalize.md) · [`LlamaCppEmbeddingOptions`](LlamaCppEmbeddingOptions.md) · [`LlamaCppEmbeddingService`](LlamaCppEmbeddingService.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EmbeddingService.ts#L778`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/EmbeddingService.ts#L778)

<!-- END GENERATED -->
