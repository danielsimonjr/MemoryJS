[MemoryJS Reference](../../index.md) / [types](index.md) / PathResult

# PathResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1571`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1571)

**Usage**

```ts
interface PathResult
```

Phase 4 Sprint 7: Result of a path finding operation.

## Import

```ts
import type { PathResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PathResult
```

## Public Members

<a id="member-path"></a>
- `path: string[]` — Path from source to target as array of node names
<a id="member-length"></a>
- `length: number` — Total length of the path (number of hops or weighted distance)
<a id="member-relations"></a>
- `relations: Relation[]` — Relations along the path

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1571`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1571)

<!-- END GENERATED -->
