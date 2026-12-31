[MemoryJS Reference](../../index.md) / [types](index.md) / PreparedEntity

# PreparedEntity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2478`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2478)

**Usage**

```ts
interface PreparedEntity
```

Phase 12 Sprint 1: Entity data pre-processed for efficient similarity comparisons. Pre-computes normalized Sets once to avoid repeated creation during O(n^2) comparisons.

## Import

```ts
import type { PreparedEntity } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PreparedEntity
```

## Public Members

<a id="member-entity"></a>
- `entity: Entity` — Original entity reference
<a id="member-namelower"></a>
- `nameLower: string` — Lowercase name for comparison
<a id="member-typelower"></a>
- `typeLower: string` — Lowercase entity type
<a id="member-observationset"></a>
- `observationSet: Set<string>` — Set of lowercase observations
<a id="member-tagset"></a>
- `tagSet: Set<string>` — Set of lowercase tags
<a id="member-namehash"></a>
- `nameHash?: number` — FNV-1a hash of name for fast bucketing (optional)

## Examples

**In[1]:=**
```ts
const prepared: PreparedEntity = {
  entity: originalEntity,
  nameLower: 'alice',
  typeLower: 'person',
  observationSet: new Set(['works at techcorp', 'loves typescript']),
  tagSet: new Set(['employee', 'developer']),
  nameHash: 2851307223
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2478`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2478)

<!-- END GENERATED -->
