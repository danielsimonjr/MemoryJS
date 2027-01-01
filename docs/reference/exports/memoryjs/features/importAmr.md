[MemoryJS Reference](../../index.md) / [features](index.md) / importAmr

# importAmr

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrSync.ts:1208`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrSync.ts#L1208)

**Usage**

```ts
importAmr(ctx, root, opts?)
```

Import the memory repo into the graph. Each entity runs on its own. Relations are created in a second pass.

## Import

```ts
import { importAmr } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** ctx - Manager context of the graph.
- **Param:** root - Memory root.
- **Param:** opts - Import options.
- **Returns:** The import report.

### TypeScript signatures

```ts
function importAmr(ctx: ManagerContext, root: string, opts?: AmrImportOptions): Promise<AmrImportReport>
```

## See Also

[`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md) · [`AmrExportReport`](AmrExportReport.md) · [`AmrFileReport`](AmrFileReport.md) · [`AmrImportEntity`](AmrImportEntity.md) · [`AmrImportOptions`](AmrImportOptions.md) · [`AmrImportReport`](AmrImportReport.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrSync.ts#L1208`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrSync.ts#L1208)

<!-- END GENERATED -->
