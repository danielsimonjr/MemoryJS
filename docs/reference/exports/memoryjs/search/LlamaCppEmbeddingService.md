[MemoryJS Reference](../../index.md) / [search](index.md) / LlamaCppEmbeddingService

# LlamaCppEmbeddingService

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/EmbeddingService.ts:370`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/EmbeddingService.ts#L370)

**Usage**

```ts
new LlamaCppEmbeddingService(options)
```

Embedding service that calls a llama.cpp server over HTTP.

## Import

```ts
import { LlamaCppEmbeddingService } from '@danielsimonjr/memoryjs';
```

## Details

- Requests go only to loopback hosts or to hosts in `allowedHosts`. The service limits the request time, the response size and the vector dimensions.

## TypeScript Signatures

```ts
class LlamaCppEmbeddingService
new LlamaCppEmbeddingService(options?: LlamaCppEmbeddingOptions): LlamaCppEmbeddingService
```

## Public Members

<a id="member-provider"></a>
- `readonly provider: "llamacpp"` — Provider name for identification
<a id="member-model"></a>
- `readonly model: string` — Model name being used
<a id="member-baseurl"></a>
- `readonly baseUrl: string` — *Unverified: no doc comment*
<a id="member-requesttimeoutms"></a>
- `readonly requestTimeoutMs: number` — *Unverified: no doc comment*
<a id="member-dimensions"></a>
- `dimensions: number` — Number of dimensions in the embedding vectors
<a id="member-isready"></a>
- `isReady(): Promise<boolean>` — Probe the server once and learn the true embedding width.  Returns false rather than throwing when the server is down, so a caller can fall back to another provider instead of failing the whole process.
<a id="member-embed"></a>
- `embed(text: string, mode?: EmbeddingMode): Promise<number[]>` — Generate embedding for a single text.
<a id="member-embedbatch"></a>
- `embedBatch(texts: string[], _mode?: EmbeddingMode): Promise<number[][]>` — Generate embeddings for multiple texts in batch.

## See Also

[`createEmbeddingService`](createEmbeddingService.md) · [`DOCUMENT_PREFIX`](DOCUMENT_PREFIX.md) · [`EmbeddingProgressCallback`](EmbeddingProgressCallback.md) · [`l2Normalize`](l2Normalize.md) · [`LlamaCppEmbeddingOptions`](LlamaCppEmbeddingOptions.md) · [`LocalEmbeddingService`](LocalEmbeddingService.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EmbeddingService.ts#L370`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/EmbeddingService.ts#L370)

<!-- END GENERATED -->
