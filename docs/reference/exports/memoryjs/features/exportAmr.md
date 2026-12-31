[MemoryJS Reference](../../index.md) / [features](index.md) / exportAmr

# exportAmr

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrSync.ts:737`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrSync.ts#L737)

**Usage**

```ts
exportAmr(list, rels, root, opts)
```

Export graph entities to the memory repo. The write is one commit, and the commit runs only when `dryRun` is false. Every refusal is decided before any write (the text checks and the read-only path check of the writer run in both modes), so a dry run and a real run return the same report.

## Import

```ts
import { exportAmr } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** list - Entities to export. Hubs and the index list only the entities in `list`, so pass the full set of each exported type.
- **Param:** rels - Relations of the graph. Only the outgoing relations of an exported entity are written, and
never one to an entity that the skip rules leave out.
- **Param:** root - Memory root (the repository top).
- **Param:** opts - Sync options.
- **Returns:** The export report.

## TypeScript Signatures

```ts
function exportAmr(list: Entity[], rels: Relation[], root: string, opts?: AmrSyncOptions): Promise<AmrExportReport>
```

## See Also

[`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md) · [`AmrExportReport`](AmrExportReport.md) · [`AmrFileReport`](AmrFileReport.md) · [`AmrImportEntity`](AmrImportEntity.md) · [`AmrImportOptions`](AmrImportOptions.md) · [`AmrImportReport`](AmrImportReport.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrSync.ts#L737`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrSync.ts#L737)

<!-- END GENERATED -->
