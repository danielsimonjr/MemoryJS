[MemoryJS Reference](../../index.md) / [types](index.md) / Relation

# Relation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:312`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L312)

**Usage**

```ts
interface Relation
```

Represents a directed relation between two entities.

## Import

```ts
import type { Relation } from '@danielsimonjr/memoryjs';
```

## Details

- Relations form the edges of the knowledge graph, connecting entities with semantic relationships.

### TypeScript signatures

```ts
interface Relation
```

## Public Members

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
<a id="member-properties"></a>
- `properties?: RelationProperties` — Structured properties for typed access
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — Arbitrary metadata for custom attributes

## Examples

**In[1]:=**
```ts
const relation: Relation = {
  from: "Alice",
  to: "TechCorp",
  relationType: "works_at",
  createdAt: "2024-01-01T00:00:00Z",
  lastModified: "2024-01-01T00:00:00Z"
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L312`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L312)

<!-- END GENERATED -->
