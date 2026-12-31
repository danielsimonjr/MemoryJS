[MemoryJS Reference](../../index.md) / [types](index.md) / GraphCompressionResult

# GraphCompressionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:862`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L862)

**Usage**

```ts
interface GraphCompressionResult
```

Result summary from graph compression operations.

## Import

```ts
import type { GraphCompressionResult } from '@danielsimonjr/memoryjs';
```

## Details

- Provides statistics about deduplication, merging, and space savings achieved through compression.

### TypeScript signatures

```ts
interface GraphCompressionResult
```

## Public Members

<a id="member-duplicatesfound"></a>
- `duplicatesFound: number` — Number of duplicate entities found
<a id="member-entitiesmerged"></a>
- `entitiesMerged: number` — Number of entities merged into others
<a id="member-observationscompressed"></a>
- `observationsCompressed: number` — Number of observations compressed
<a id="member-relationsconsolidated"></a>
- `relationsConsolidated: number` — Number of relations consolidated
<a id="member-spacefreed"></a>
- `spaceFreed: number` — Approximate character count saved
<a id="member-mergedentities"></a>
- `mergedEntities: { kept: string; merged: string[]; }[]` — Details of which entities were merged

## Examples

**In[1]:=**
```ts
const result: CompressionResult = {
  duplicatesFound: 15,
  entitiesMerged: 10,
  observationsCompressed: 25,
  relationsConsolidated: 30,
  spaceFreed: 5000,
  mergedEntities: [
    { kept: "Alice", merged: ["Alice_Smith", "A_Smith"] },
    { kept: "TechCorp", merged: ["Tech_Corp", "TechCorporation"] }
  ]
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L862`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L862)

<!-- END GENERATED -->
