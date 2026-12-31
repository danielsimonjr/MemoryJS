[MemoryJS Reference](../../index.md) / [types](index.md) / ExportOptions

# ExportOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1029`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1029)

**Usage**

```ts
interface ExportOptions
```

Options for export operations with optional compression.

## Import

```ts
import type { ExportOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ExportOptions
```

## Public Members

<a id="member-filter"></a>
- `filter?: ExportFilter` — Optional filter criteria for the export
<a id="member-compress"></a>
- `compress?: boolean` — Whether to compress the export with brotli (default: false, auto-enabled for >100KB)
<a id="member-compressionquality"></a>
- `compressionQuality?: number` — Brotli quality level 0-11 (default: 6). Higher = better compression but slower.
<a id="member-streaming"></a>
- `streaming?: boolean` — Whether to use streaming mode for large exports
<a id="member-outputpath"></a>
- `outputPath?: string` — Output file path for streaming mode

## Examples

**In[1]:=**
```ts
const options: ExportOptions = {
  filter: { entityType: 'person' },
  compress: true,
  compressionQuality: 11
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1029`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1029)

<!-- END GENERATED -->
