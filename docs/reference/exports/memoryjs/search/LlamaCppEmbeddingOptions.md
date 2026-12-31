[MemoryJS Reference](../../index.md) / [search](index.md) / LlamaCppEmbeddingOptions

# LlamaCppEmbeddingOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/EmbeddingService.ts:345`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/EmbeddingService.ts#L345)

**Usage**

```ts
interface LlamaCppEmbeddingOptions
```

llama.cpp Embedding Service

## Import

```ts
import type { LlamaCppEmbeddingOptions } from '@danielsimonjr/memoryjs';
```

## Details

- Talks to a local `llama-server` over its OpenAI-compatible `/v1/embeddings` endpoint, so any GGUF the server was started with can produce embeddings — including large dedicated embedding models such as qwen3-embedding (4096-dim), which the `local` transformers.js provider cannot serve.
- Start a server with, for example:   llama-server -m qwen3-embedding.gguf --embedding --pooling mean --port 8080
- DIMENSIONS ARE DISCOVERED, NEVER ASSUMED — the load-bearing difference from the other two providers. OpenAI and local are each pinned to one model, so a hardcoded `dimensions` constant is safe there. A llama.cpp server serves whatever GGUF it was launched with, so a constant would be a guess — and a vector store built on the wrong dimension does not error, it returns confident nonsense. The dimension is probed on first use and then ENFORCED: if the server is later restarted with a different model, subsequent calls throw rather than quietly writing incomparable vectors alongside the existing ones.

## TypeScript Signatures

```ts
interface LlamaCppEmbeddingOptions
```

## Public Members

<a id="member-baseurl"></a>
- `baseUrl?: string` — *Unverified: no doc comment*
<a id="member-model"></a>
- `model?: string` — *Unverified: no doc comment*
<a id="member-allowedhosts"></a>
- `allowedHosts?: string[]` — Additional non-loopback hostnames that may receive embedding requests.
<a id="member-requesttimeoutms"></a>
- `requestTimeoutMs?: number` — Request timeout in milliseconds (default 10 seconds, maximum 2 minutes).

## Examples

**In[1]:=**
```ts
const service = new LlamaCppEmbeddingService({ baseUrl: 'http://127.0.0.1:8080' });
if (await service.isReady()) {
  const embedding = await service.embed('Hello world');
}
```
*Not executed during generation.*

## See Also

[`createEmbeddingService`](createEmbeddingService.md) · [`DOCUMENT_PREFIX`](DOCUMENT_PREFIX.md) · [`EmbeddingProgressCallback`](EmbeddingProgressCallback.md) · [`l2Normalize`](l2Normalize.md) · [`LlamaCppEmbeddingService`](LlamaCppEmbeddingService.md) · [`LocalEmbeddingService`](LocalEmbeddingService.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EmbeddingService.ts#L345`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/EmbeddingService.ts#L345)

<!-- END GENERATED -->
