[MemoryJS Reference](../../index.md) / [types](index.md) / EmbeddingMode

# EmbeddingMode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/types.ts:1644`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L1644)

**Usage**

```ts
type EmbeddingMode
```

Phase 12 Sprint 5: Embedding mode for query-optimized encoding.

## Import

```ts
import type { EmbeddingMode } from '@danielsimonjr/memoryjs';
```

## Details

- 'query': For search queries (shorter, typically prepended with query prefix) - 'document': For document/passage indexing (longer, prepended with document prefix)

## TypeScript Signatures

```ts
type EmbeddingMode = 'query' | 'document';
```

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1644`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L1644)

<!-- END GENERATED -->
