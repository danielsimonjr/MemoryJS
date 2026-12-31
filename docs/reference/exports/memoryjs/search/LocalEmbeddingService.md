[MemoryJS Reference](../../index.md) / [search](index.md) / LocalEmbeddingService

# LocalEmbeddingService

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/EmbeddingService.ts:632`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/EmbeddingService.ts#L632)

**Usage**

```ts
new LocalEmbeddingService(model)
```

Local Embedding Service

## Import

```ts
import { LocalEmbeddingService } from '@danielsimonjr/memoryjs';
```

## Details

- Uses Transformers.js (`@huggingface/transformers`) for local embedding generation. No API calls are necessary. The service runs offline after the first model download. Phase 12 Sprint 5: Added mode parameter and progress callback support.
- `@huggingface/transformers` is an optional peer dependency. Install it to use this service. Without it, `initialize()` throws and `isReady()` returns false.

## TypeScript Signatures

```ts
class LocalEmbeddingService
new LocalEmbeddingService(model?: string): LocalEmbeddingService
```

## Public Members

<a id="member-dimensions"></a>
- `readonly dimensions: number` — Number of dimensions in the embedding vectors
<a id="member-provider"></a>
- `readonly provider: "local"` — Provider name for identification
<a id="member-model"></a>
- `readonly model: string` — Model name being used
<a id="member-initialize"></a>
- `initialize(): Promise<void>` — Initialize the model pipeline. Must be called before using embed/embedBatch.
<a id="member-isready"></a>
- `isReady(): Promise<boolean>` — Check if the service is ready.
<a id="member-embed"></a>
- `embed(text: string, mode?: EmbeddingMode): Promise<number[]>` — Generate embedding for a single text.
<a id="member-embedbatch"></a>
- `embedBatch(texts: string[], mode?: EmbeddingMode): Promise<number[][]>` — Generate embeddings for multiple texts in batch. Note: Local processing is done sequentially to avoid memory issues.
<a id="member-embedbatchwithprogress"></a>
- `embedBatchWithProgress(texts: string[], mode?: EmbeddingMode, onProgress?: EmbeddingProgressCallback): Promise<number[][]>` — Generate embeddings with progress callback support.  Phase 12 Sprint 5: Added for tracking progress on large batch operations.

## Examples

**In[1]:=**
```ts
const service = new LocalEmbeddingService();
await service.initialize();
const embedding = await service.embed("Hello world", 'query');
```
*Not executed during generation.*

## See Also

[`createEmbeddingService`](createEmbeddingService.md) · [`DOCUMENT_PREFIX`](DOCUMENT_PREFIX.md) · [`EmbeddingProgressCallback`](EmbeddingProgressCallback.md) · [`l2Normalize`](l2Normalize.md) · [`LlamaCppEmbeddingOptions`](LlamaCppEmbeddingOptions.md) · [`LlamaCppEmbeddingService`](LlamaCppEmbeddingService.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EmbeddingService.ts#L632`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/EmbeddingService.ts#L632)

<!-- END GENERATED -->
