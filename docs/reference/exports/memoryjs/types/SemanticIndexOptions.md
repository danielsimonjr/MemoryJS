[MemoryJS Reference](../../index.md) / [types](index.md) / SemanticIndexOptions

# SemanticIndexOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1846`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L1846)

**Usage**

```ts
interface SemanticIndexOptions
```

Phase 4 Sprint 12: Options for semantic search indexing.

## Import

```ts
import type { SemanticIndexOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface SemanticIndexOptions
```

## Public Members

<a id="member-forcereindex"></a>
- `forceReindex?: boolean` — Force re-indexing even if embeddings exist
<a id="member-onprogress"></a>
- `onProgress?: (current: number, total: number) => void` — Progress callback for large graphs
<a id="member-batchsize"></a>
- `batchSize?: number` — Batch size for embedding API calls
<a id="member-signal"></a>
- `signal?: AbortSignal` — AbortSignal for cancellation support (Phase 9B)

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1846`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L1846)

<!-- END GENERATED -->
