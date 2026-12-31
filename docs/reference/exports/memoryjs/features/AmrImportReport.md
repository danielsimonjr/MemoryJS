[MemoryJS Reference](../../index.md) / [features](index.md) / AmrImportReport

# AmrImportReport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrSync.ts:134`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrSync.ts#L134)

**Usage**

```ts
interface AmrImportReport
```

Report of importAmr. Dry and real runs return deep-equal reports.

## Import

```ts
import type { AmrImportReport } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AmrImportReport
```

## Public Members

<a id="member-entities"></a>
- `entities: AmrImportEntity[]` — One entry per Markdown file, in path order.
<a id="member-relations"></a>
- `relations: { created: number; removed: number; }` — Count of relations that the import creates and removes.
<a id="member-danglinglinks"></a>
- `danglingLinks: { file: string; link: string; }[]` — Links with no target file.
<a id="member-warnings"></a>
- `warnings: string[]` — Notes, for example a front matter value that is not used.

## See Also

[`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md) · [`AmrExportReport`](AmrExportReport.md) · [`AmrFileReport`](AmrFileReport.md) · [`AmrImportEntity`](AmrImportEntity.md) · [`AmrImportOptions`](AmrImportOptions.md) · [`amrPathForEntity`](amrPathForEntity.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrSync.ts#L134`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrSync.ts#L134)

<!-- END GENERATED -->
