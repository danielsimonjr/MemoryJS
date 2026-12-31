[MemoryJS Reference](../../index.md) / [features](index.md) / ArchiveResult

# ArchiveResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/ArchiveManager.ts:58`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ArchiveManager.ts#L58)

**Usage**

```ts
interface ArchiveResult
```

Result of archive operation. Extends ArchiveResultExtended with compression statistics.

## Import

```ts
import type { ArchiveResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ArchiveResult
```

## Public Members

<a id="member-archived"></a>
- `archived: number` — Number of entities archived
<a id="member-entitynames"></a>
- `entityNames: string[]` — Names of archived entities
<a id="member-archivepath"></a>
- `archivePath?: string` — Path to the archive file (if created)
<a id="member-originalsize"></a>
- `originalSize?: number` — Original size of archive data in bytes
<a id="member-compressedsize"></a>
- `compressedSize?: number` — Compressed size in bytes
<a id="member-compressionratio"></a>
- `compressionRatio?: number` — Compression ratio (compressedSize / originalSize). Lower is better.

## See Also

[`ArchiveCriteria`](ArchiveCriteria.md) · [`ArchiveManager`](ArchiveManager.md) · [`ArchiveOptions`](ArchiveOptions.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/ArchiveManager.ts#L58`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ArchiveManager.ts#L58)

<!-- END GENERATED -->
