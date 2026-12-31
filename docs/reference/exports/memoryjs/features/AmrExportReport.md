[MemoryJS Reference](../../index.md) / [features](index.md) / AmrExportReport

# AmrExportReport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrSync.ts:110`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrSync.ts#L110)

**Usage**

```ts
interface AmrExportReport
```

Report of exportAmr. Dry and real runs return deep-equal reports.

## Import

```ts
import type { AmrExportReport } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AmrExportReport
```

## Public Members

<a id="member-files"></a>
- `files: AmrFileReport[]` — One entry per entity file that the export handles, then each refused hub or index file.
<a id="member-skipped"></a>
- `skipped: { type: number; notLatest: number; archived: number; private: number; invalidObservations: number; secret: number; }` — Count of entities and observations that the export skipped, by rule.
<a id="member-warnings"></a>
- `warnings: string[]` — Notes, one per dropped or rewritten value.
<a id="member-writeerror"></a>
- `writeError?: string` — Set when the writer failed, or a dry run with a runner finds the tree not ready.

## See Also

[`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md) · [`AmrFileReport`](AmrFileReport.md) · [`AmrImportEntity`](AmrImportEntity.md) · [`AmrImportOptions`](AmrImportOptions.md) · [`AmrImportReport`](AmrImportReport.md) · [`amrPathForEntity`](amrPathForEntity.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrSync.ts#L110`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrSync.ts#L110)

<!-- END GENERATED -->
