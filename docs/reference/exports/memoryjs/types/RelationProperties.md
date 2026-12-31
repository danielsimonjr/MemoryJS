[MemoryJS Reference](../../index.md) / [types](index.md) / RelationProperties

# RelationProperties

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:269`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L269)

**Usage**

```ts
interface RelationProperties
```

Typed properties for relations. Use this for structured access to common relation attributes. For arbitrary key-value pairs, use the `metadata` field instead.

## Import

```ts
import type { RelationProperties } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RelationProperties
```

## Public Members

<a id="member-bidirectional"></a>
- `bidirectional?: boolean` — Whether this relation is bidirectional (A->B implies B->A)
<a id="member-validfrom"></a>
- `validFrom?: string` — Temporal validity - when this relation became valid (ISO 8601)
<a id="member-validuntil"></a>
- `validUntil?: string` — Temporal validity - when this relation stops being valid (ISO 8601)
<a id="member-source"></a>
- `source?: string` — Source/provenance of this relation
<a id="member-method"></a>
- `method?: "declared" | "imported" | "inferred" | "observed"` — How this relation was established
<a id="member-confirmationcount"></a>
- `confirmationCount?: number` — Number of times this relation has been confirmed
<a id="member-contradictioncount"></a>
- `contradictionCount?: number` — Number of times this relation has been contradicted
<a id="member-custom"></a>
- `custom?: Record<string, unknown>` — Custom typed properties for domain-specific extensions

## Examples

**In[1]:=**
```ts
const relation: Relation = {
  from: 'Alice',
  to: 'Bob',
  relationType: 'knows',
  weight: 0.8,
  properties: {
    bidirectional: true,
    validFrom: '2024-01-01',
    source: 'social_network_import',
  },
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L269`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L269)

<!-- END GENERATED -->
