[MemoryJS Reference](../../index.md) / [types](index.md) / EmbeddingService

# EmbeddingService

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1659`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1659)

**Usage**

```ts
interface EmbeddingService
```

Phase 4 Sprint 10: Embedding service interface for vector embeddings.

## Import

```ts
import type { EmbeddingService } from '@danielsimonjr/memoryjs';
```

## Details

- Provides abstraction over different embedding providers (OpenAI, local models). Implementations can use cloud APIs or local transformer models.

### TypeScript signatures

```ts
interface EmbeddingService
```

## Public Members

<a id="member-dimensions"></a>
- `readonly dimensions: number` — Number of dimensions in the embedding vectors
<a id="member-provider"></a>
- `readonly provider: string` — Provider name for identification
<a id="member-model"></a>
- `readonly model: string` — Model name being used
<a id="member-embed"></a>
- `embed(text: string, mode?: EmbeddingMode): Promise<number[]>` — Generate embedding for a single text.
<a id="member-embedbatch"></a>
- `embedBatch(texts: string[], mode?: EmbeddingMode): Promise<number[][]>` — Generate embeddings for multiple texts in batch.
<a id="member-isready"></a>
- `isReady(): Promise<boolean>` — Check if the service is initialized and ready.

## Examples

**In[1]:=**
```ts
const service: EmbeddingService = new OpenAIEmbeddingService(apiKey);
const embedding = await service.embed("Hello world");
console.log(`Vector dimensions: ${service.dimensions}`);
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1659`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1659)

<!-- END GENERATED -->
