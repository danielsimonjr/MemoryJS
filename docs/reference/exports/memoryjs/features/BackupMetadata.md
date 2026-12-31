[MemoryJS Reference](../../index.md) / [features](index.md) / BackupMetadata

# BackupMetadata

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/IOManager.ts:111`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/IOManager.ts#L111)

**Usage**

```ts
interface BackupMetadata
```

Metadata that a backup file records: time, graph counts, size and compression.

## Import

```ts
import type { BackupMetadata } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface BackupMetadata
```

## Public Members

<a id="member-timestamp"></a>
- `timestamp: string` — *Unverified: no doc comment*
<a id="member-entitycount"></a>
- `entityCount: number` — *Unverified: no doc comment*
<a id="member-relationcount"></a>
- `relationCount: number` — *Unverified: no doc comment*
<a id="member-filesize"></a>
- `fileSize: number` — *Unverified: no doc comment*
<a id="member-description"></a>
- `description?: string` — *Unverified: no doc comment*
<a id="member-compressed"></a>
- `compressed?: boolean` — *Unverified: no doc comment*
<a id="member-originalsize"></a>
- `originalSize?: number` — *Unverified: no doc comment*
<a id="member-compressionratio"></a>
- `compressionRatio?: number` — *Unverified: no doc comment*
<a id="member-compressionformat"></a>
- `compressionFormat?: "brotli" | "none"` — *Unverified: no doc comment*

## See Also

[`BackupInfo`](BackupInfo.md) · [`ExportFormat`](ExportFormat.md) · [`ImportFormat`](ImportFormat.md) · [`IngestInput`](IngestInput.md) · [`IngestOptions`](IngestOptions.md) · [`IngestProduced`](IngestProduced.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/IOManager.ts#L111`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/IOManager.ts#L111)

<!-- END GENERATED -->
