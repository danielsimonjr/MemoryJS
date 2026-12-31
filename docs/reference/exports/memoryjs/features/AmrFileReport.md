[MemoryJS Reference](../../index.md) / [features](index.md) / AmrFileReport

# AmrFileReport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrSync.ts:96`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrSync.ts#L96)

**Usage**

```ts
interface AmrFileReport
```

Result of a sync: a graph change or an export write.

## Import

```ts
import type { AmrFileReport } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AmrFileReport
```

## Public Members

<a id="member-path"></a>
- `path: string` — Repo-relative path with `/`.
<a id="member-action"></a>
- `action: "create" | "refused" | "unchanged" | "update"` — What the export does with the file.
<a id="member-changedlines"></a>
- `changedLines: number` — Number of lines that the export adds or changes.
<a id="member-stale"></a>
- `stale: number` — Bullets of the main section that match no observation.
<a id="member-reason"></a>
- `reason?: string` — Why the file is refused.

## See Also

[`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md) · [`AmrExportReport`](AmrExportReport.md) · [`AmrImportEntity`](AmrImportEntity.md) · [`AmrImportOptions`](AmrImportOptions.md) · [`AmrImportReport`](AmrImportReport.md) · [`amrPathForEntity`](amrPathForEntity.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrSync.ts#L96`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrSync.ts#L96)

<!-- END GENERATED -->
