[MemoryJS Reference](../../index.md) / [features](index.md) / AmrImportOptions

# AmrImportOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrSync.ts:146`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrSync.ts#L146)

**Usage**

```ts
interface AmrImportOptions
```

Options of importAmr.

## Import

```ts
import type { AmrImportOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AmrImportOptions
```

## Public Members

<a id="member-mode"></a>
- `mode?: AmrSyncMode` — `add-only` (default) or `reconcile`.
<a id="member-dryrun"></a>
- `dryRun?: boolean` — True (default) changes nothing.
<a id="member-namespace"></a>
- `namespace?: string` — Namespace prefix of entity names. The sync normalises the namespace to NFC.
<a id="member-now"></a>
- `now?: Date` — Clock for the validity checks of `reconcile`. Defaults to the current time.

## See Also

[`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md) · [`AmrExportReport`](AmrExportReport.md) · [`AmrFileReport`](AmrFileReport.md) · [`AmrImportEntity`](AmrImportEntity.md) · [`AmrImportReport`](AmrImportReport.md) · [`amrPathForEntity`](amrPathForEntity.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrSync.ts#L146`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrSync.ts#L146)

<!-- END GENERATED -->
