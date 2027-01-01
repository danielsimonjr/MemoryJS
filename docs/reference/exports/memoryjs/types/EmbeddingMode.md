[MemoryJS Reference](../../index.md) / [types](index.md) / EmbeddingMode

# EmbeddingMode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/types.ts:1644`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1644)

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

- 'query': For search queries (shorter, typically prepended with query prefix)
- 'document': For document/passage indexing (longer, prepended with document prefix)

### TypeScript signatures

```ts
type EmbeddingMode = 'query' | 'document';
```

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1644`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1644)

<!-- END GENERATED -->
