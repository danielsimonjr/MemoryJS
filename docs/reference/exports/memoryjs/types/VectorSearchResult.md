[MemoryJS Reference](../../index.md) / [types](index.md) / VectorSearchResult

# VectorSearchResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1803`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L1803)

**Usage**

```ts
interface VectorSearchResult
```

Phase 4 Sprint 11: Result from vector similarity search.

## Import

```ts
import type { VectorSearchResult } from '@danielsimonjr/memoryjs';
```

## Details

- Contains the entity name and similarity score from vector search.

## TypeScript Signatures

```ts
interface VectorSearchResult
```

## Public Members

<a id="member-name"></a>
- `name: string` — Entity name
<a id="member-score"></a>
- `score: number` — Similarity score (0.0 to 1.0, cosine similarity)

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1803`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L1803)

<!-- END GENERATED -->
