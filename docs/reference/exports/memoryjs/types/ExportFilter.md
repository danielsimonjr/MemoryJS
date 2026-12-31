[MemoryJS Reference](../../index.md) / [types](index.md) / ExportFilter

# ExportFilter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:786`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L786)

**Usage**

```ts
interface ExportFilter
```

Export filter criteria for filtering graph exports by date, type, or tags.

## Import

```ts
import type { ExportFilter } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ExportFilter
```

## Public Members

<a id="member-startdate"></a>
- `startDate?: string` — Start date for filtering (ISO 8601)
<a id="member-enddate"></a>
- `endDate?: string` — End date for filtering (ISO 8601)
<a id="member-entitytype"></a>
- `entityType?: string` — Entity type filter
<a id="member-tags"></a>
- `tags?: string[]` — Tags filter

## Examples

**In[1]:=**
```ts
const filter: ExportFilter = {
  startDate: '2024-01-01',
  endDate: '2024-12-31',
  entityType: 'Person',
  tags: ['important', 'reviewed']
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L786`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L786)

<!-- END GENERATED -->
