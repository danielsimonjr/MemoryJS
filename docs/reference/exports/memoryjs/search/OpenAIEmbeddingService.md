[MemoryJS Reference](../../index.md) / [search](index.md) / OpenAIEmbeddingService

# OpenAIEmbeddingService

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/EmbeddingService.ts:117`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EmbeddingService.ts#L117)

**Usage**

```ts
new OpenAIEmbeddingService(apiKey, model?)
```

OpenAI Embedding Service

## Import

```ts
import { OpenAIEmbeddingService } from '@danielsimonjr/memoryjs';
```

## Details

- Uses OpenAI's text-embedding-3-small model for generating embeddings. Supports single and batch embedding with rate limit handling. Phase 12 Sprint 5: Added mode parameter and progress callback support.

### TypeScript signatures

```ts
class OpenAIEmbeddingService
new OpenAIEmbeddingService(apiKey: string, model?: string): OpenAIEmbeddingService
```

## Public Members

<a id="member-dimensions"></a>
- `readonly dimensions: number` — *Unverified: no doc comment*
<a id="member-provider"></a>
- `readonly provider: "openai"` — *Unverified: no doc comment*
<a id="member-model"></a>
- `readonly model: string` — *Unverified: no doc comment*
<a id="member-isready"></a>
- `isReady(): Promise<boolean>` — Check if the service is ready.
<a id="member-embed"></a>
- `embed(text: string, mode?: EmbeddingMode): Promise<number[]>` — Generate embedding for a single text.
<a id="member-embedbatch"></a>
- `embedBatch(texts: string[], mode?: EmbeddingMode): Promise<number[][]>` — Generate embeddings for multiple texts in batch.
<a id="member-embedbatchwithprogress"></a>
- `embedBatchWithProgress(texts: string[], mode?: EmbeddingMode, onProgress?: EmbeddingProgressCallback): Promise<number[][]>` — Generate embeddings with progress callback support. Phase 12 Sprint 5: Added for tracking progress on large batch operations.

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
- Source [`src/search/EmbeddingService.ts#L117`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EmbeddingService.ts#L117)

<!-- END GENERATED -->
