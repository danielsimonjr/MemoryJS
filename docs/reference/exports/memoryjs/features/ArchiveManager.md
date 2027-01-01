[MemoryJS Reference](../../index.md) / [features](index.md) / ArchiveManager

# ArchiveManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/ArchiveManager.ts:79`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ArchiveManager.ts#L79)

**Usage**

```ts
new ArchiveManager(storage, governanceHooks?, sidecarBasePath?)
```

Manages archive operations for the knowledge graph.

## Import

```ts
import { ArchiveManager } from '@danielsimonjr/memoryjs';
```

## Details

- Archives are stored as brotli-compressed files in the `.archives` directory. Maximum compression quality is used for optimal long-term storage.

### TypeScript signatures

```ts
class ArchiveManager
new ArchiveManager(storage: GraphStorage, governanceHooks?: GovernanceHooks, sidecarBasePath?: string): ArchiveManager
```

## Public Members

<a id="member-archiveentities"></a>
- `archiveEntities(criteria: ArchiveCriteria, options?: ArchiveOptions | boolean): Promise<ArchiveResult>` — Archive old or low-importance entities. Entities matching ANY of the criteria are archived: - lastModified older than olderThan date - importance less than importanceLessThan - has at least one tag from tags array By default, archived entities are saved to a compressed file before being removed from the active graph. Use `saveToFile: false` to skip creating the archive file. Phase 9B: Supports progress tracking and cancellation via options.
<a id="member-listarchives"></a>
- `listArchives(): Promise<Array<{ fileName: string; filePath: string; timestamp: string; entityCount: number; compressed: boolean; originalSize?: number; compressedSize?: number; compressionRatio?: number; }>>` — List all available archives.
<a id="member-getarchivedir"></a>
- `getArchiveDir(): string` — Get the path to the archives directory.

## See Also

[`ArchiveCriteria`](ArchiveCriteria.md) · [`ArchiveOptions`](ArchiveOptions.md) · [`ArchiveResult`](ArchiveResult.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/ArchiveManager.ts#L79`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/ArchiveManager.ts#L79)

<!-- END GENERATED -->
