[MemoryJS Reference](../../index.md) / [types](index.md) / ReadonlyKnowledgeGraph

# ReadonlyKnowledgeGraph

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/types.ts:374`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L374)

**Usage**

```ts
type ReadonlyKnowledgeGraph
```

Read-only version of KnowledgeGraph for safe cache access. Prevents accidental mutation of cached data.

## Import

```ts
import type { ReadonlyKnowledgeGraph } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type ReadonlyKnowledgeGraph = {
  readonly entities: readonly Entity[];
  readonly relations: readonly Relation[];
};
```

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L374`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L374)

<!-- END GENERATED -->
