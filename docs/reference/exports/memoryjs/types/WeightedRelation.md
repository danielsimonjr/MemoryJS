[MemoryJS Reference](../../index.md) / [types](index.md) / WeightedRelation

# WeightedRelation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1611`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1611)

**Usage**

```ts
interface WeightedRelation
```

A relation that has a weight value (required). Useful for weighted graph algorithms (e.g., shortest path with weights).

## Import

```ts
import type { WeightedRelation } from '@danielsimonjr/memoryjs';
```

## Details

- NOTE: The base Relation interface now has optional weight/metadata (Phase 1 Sprint 4). Use WeightedRelation when weight is required.

### TypeScript signatures

```ts
interface WeightedRelation
```

## Public Members

<a id="member-weight"></a>
- `weight: number` — Weight for the relation - required for weighted algorithms (0-1)
<a id="member-from"></a>
- `from: string` — Source entity name
<a id="member-to"></a>
- `to: string` — Target entity name
<a id="member-relationtype"></a>
- `relationType: string` — Type of relationship (should be in active voice, e.g., "works_at", "manages")
<a id="member-createdat"></a>
- `createdAt?: string` — ISO 8601 timestamp when relation was created
<a id="member-lastmodified"></a>
- `lastModified?: string` — ISO 8601 timestamp when relation was last modified
<a id="member-confidence"></a>
- `confidence?: number` — Confidence score for this relation (0-1)
<a id="member-properties"></a>
- `properties?: RelationProperties` — Structured properties for typed access
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — Arbitrary metadata for custom attributes

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1611`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1611)

<!-- END GENERATED -->
