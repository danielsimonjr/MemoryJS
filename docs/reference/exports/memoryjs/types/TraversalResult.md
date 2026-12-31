[MemoryJS Reference](../../index.md) / [types](index.md) / TraversalResult

# TraversalResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1559`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1559)

**Usage**

```ts
interface TraversalResult
```

Phase 4 Sprint 6: Result of a graph traversal operation.

## Import

```ts
import type { TraversalResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface TraversalResult
```

## Public Members

<a id="member-nodes"></a>
- `nodes: string[]` — Nodes visited in traversal order
<a id="member-depths"></a>
- `depths: Map<string, number>` — Depth at which each node was found
<a id="member-parents"></a>
- `parents: Map<string, string | null>` — Parent node for each visited node (for path reconstruction)

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1559`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1559)

<!-- END GENERATED -->
