[MemoryJS Reference](../../index.md) / [types](index.md) / ReadonlyKnowledgeGraph

# ReadonlyKnowledgeGraph

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/types.ts:374`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L374)

**Usage**

```ts
type ReadonlyKnowledgeGraph
```

Read-only version of KnowledgeGraph for safe cache access. Prevents accidental mutation of cached data.

## Import

```ts
import type { ReadonlyKnowledgeGraph } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/types/types.ts#L374`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L374)

<!-- END GENERATED -->
