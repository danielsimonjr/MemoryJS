[MemoryJS Reference](../../index.md) / [types](index.md) / ImportResult

# ImportResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:815`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L815)

**Usage**

```ts
interface ImportResult
```

Result summary from importing a knowledge graph.

## Import

```ts
import type { ImportResult } from '@danielsimonjr/memoryjs';
```

## Details

- Provides detailed statistics about what was imported, skipped, updated, and any errors encountered.

### TypeScript signatures

```ts
interface ImportResult
```

## Public Members

<a id="member-entitiesadded"></a>
- `entitiesAdded: number` — Number of new entities added
<a id="member-entitiesskipped"></a>
- `entitiesSkipped: number` — Number of entities skipped (duplicates or invalid)
<a id="member-entitiesupdated"></a>
- `entitiesUpdated: number` — Number of existing entities updated
<a id="member-relationsadded"></a>
- `relationsAdded: number` — Number of new relations added
<a id="member-relationsskipped"></a>
- `relationsSkipped: number` — Number of relations skipped (duplicates or invalid)
<a id="member-errors"></a>
- `errors: string[]` — Array of error messages encountered during import. With the `fail` strategy any error prevents the save.
<a id="member-warnings"></a>
- `warnings: string[]` — Non-fatal notes: a field that the import ignored, a repeated header row, a newer format version. A warning never prevents a save, and a dry run and a real run report the same warnings. Empty when there is none.

## Examples

**In[1]:=**
```ts
const result: ImportResult = {
  entitiesAdded: 50,
  entitiesSkipped: 10,
  entitiesUpdated: 5,
  relationsAdded: 100,
  relationsSkipped: 20,
  errors: ["Invalid entity format on line 42"]
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L815`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L815)

<!-- END GENERATED -->
