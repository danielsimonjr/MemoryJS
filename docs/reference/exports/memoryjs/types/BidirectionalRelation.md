[MemoryJS Reference](../../index.md) / [types](index.md) / BidirectionalRelation

# BidirectionalRelation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1630`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1630)

**Usage**

```ts
interface BidirectionalRelation
```

A bidirectional relation (symmetric: A->B implies B->A). Use for symmetric relationships like "married_to", "sibling_of".

## Import

```ts
import type { BidirectionalRelation } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface BidirectionalRelation
```

## Public Members

<a id="member-properties"></a>
- `properties: RelationProperties & { bidirectional: true; }` — Structured properties for typed access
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
<a id="member-weight"></a>
- `weight?: number` — Relation weight/strength (0-1), useful for weighted graph algorithms
<a id="member-confidence"></a>
- `confidence?: number` — Confidence score for this relation (0-1)
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — Arbitrary metadata for custom attributes

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1630`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1630)

<!-- END GENERATED -->
