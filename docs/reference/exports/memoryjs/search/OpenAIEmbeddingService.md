[MemoryJS Reference](../../index.md) / [search](index.md) / OpenAIEmbeddingService

# OpenAIEmbeddingService

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/EmbeddingService.ts:117`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/EmbeddingService.ts#L117)

**Usage**

```ts
new OpenAIEmbeddingService(apiKey, model)
```

OpenAI Embedding Service

## Import

```ts
import { OpenAIEmbeddingService } from '@danielsimonjr/memoryjs';
```

## Details

- Uses OpenAI's text-embedding-3-small model for generating embeddings. Supports single and batch embedding with rate limit handling. Phase 12 Sprint 5: Added mode parameter and progress callback support.

## TypeScript Signatures

```ts
class OpenAIEmbeddingService
new OpenAIEmbeddingService(apiKey: string, model?: string): OpenAIEmbeddingService
```

## Public Members

<a id="member-dimensions"></a>
- `readonly dimensions: number` — Number of dimensions in the embedding vectors
<a id="member-provider"></a>
- `readonly provider: "openai"` — Provider name for identification
<a id="member-model"></a>
- `readonly model: string` — Model name being used
<a id="member-isready"></a>
- `isReady(): Promise<boolean>` — Check if the service is ready.
<a id="member-embed"></a>
- `embed(text: string, mode?: EmbeddingMode): Promise<number[]>` — Generate embedding for a single text.
<a id="member-embedbatch"></a>
- `embedBatch(texts: string[], mode?: EmbeddingMode): Promise<number[][]>` — Generate embeddings for multiple texts in batch.
<a id="member-embedbatchwithprogress"></a>
- `embedBatchWithProgress(texts: string[], mode?: EmbeddingMode, onProgress?: EmbeddingProgressCallback): Promise<number[][]>` — Generate embeddings with progress callback support.  Phase 12 Sprint 5: Added for tracking progress on large batch operations.

## Examples

**In[1]:=**
```ts
const service = new OpenAIEmbeddingService('sk-...');
const embedding = await service.embed("Hello world", 'query');
console.log(`Generated ${embedding.length} dimensions`);
```
*Not executed during generation.*

## See Also

[`createEmbeddingService`](createEmbeddingService.md) · [`DOCUMENT_PREFIX`](DOCUMENT_PREFIX.md) · [`EmbeddingProgressCallback`](EmbeddingProgressCallback.md) · [`l2Normalize`](l2Normalize.md) · [`LlamaCppEmbeddingOptions`](LlamaCppEmbeddingOptions.md) · [`LlamaCppEmbeddingService`](LlamaCppEmbeddingService.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EmbeddingService.ts#L117`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/EmbeddingService.ts#L117)

<!-- END GENERATED -->
