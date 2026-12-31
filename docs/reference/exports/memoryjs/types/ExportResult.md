[MemoryJS Reference](../../index.md) / [types](index.md) / ExportResult

# ExportResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1063`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1063)

**Usage**

```ts
interface ExportResult
```

Result of an export operation with compression metadata.

## Import

```ts
import type { ExportResult } from '@danielsimonjr/memoryjs';
```

## Details

- Provides the exported content along with compression statistics when compression is applied.

### TypeScript signatures

```ts
interface ExportResult
```

## Public Members

<a id="member-format"></a>
- `format: string` — The export format used
<a id="member-content"></a>
- `content: string` — The exported content (string if uncompressed, base64 if compressed)
<a id="member-entitycount"></a>
- `entityCount: number` — Number of entities in the export
<a id="member-relationcount"></a>
- `relationCount: number` — Number of relations in the export
<a id="member-compressed"></a>
- `compressed: boolean` — Whether the content is compressed
<a id="member-encoding"></a>
- `encoding: "base64" | "utf-8"` — Content encoding: 'utf-8' for plain text, 'base64' for compressed
<a id="member-originalsize"></a>
- `originalSize: number` — Original size in bytes before compression
<a id="member-compressedsize"></a>
- `compressedSize: number` — Size after compression in bytes (same as original if not compressed)
<a id="member-compressionratio"></a>
- `compressionRatio: number` — Compression ratio (compressedSize / originalSize). Lower is better.
<a id="member-streamed"></a>
- `streamed?: boolean` — Whether the export was streamed to a file
<a id="member-outputpath"></a>
- `outputPath?: string` — Output file path if streamed

## Examples

**In[1]:=**
```ts
const result: ExportResult = {
  format: 'json',
  content: 'base64-encoded-data...',
  entityCount: 150,
  relationCount: 320,
  compressed: true,
  encoding: 'base64',
  originalSize: 125000,
  compressedSize: 37500,
  compressionRatio: 0.3
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1063`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1063)

<!-- END GENERATED -->
