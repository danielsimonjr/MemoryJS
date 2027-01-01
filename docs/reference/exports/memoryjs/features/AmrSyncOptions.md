[MemoryJS Reference](../../index.md) / [features](index.md) / AmrSyncOptions

# AmrSyncOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrSync.ts:27`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrSync.ts#L27)

**Usage**

```ts
interface AmrSyncOptions
```

Options of the sync. Every field has a default in AMR_SYNC_DEFAULTS.

## Import

```ts
import type { AmrSyncOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AmrSyncOptions
```

## Public Members

<a id="member-types"></a>
- `types?: string[] | null` — Entity types to export, or null for all.
<a id="member-indextopn"></a>
- `indexTopN?: number` — Number of entities in the `MEMORY.md` index, by importance.
<a id="member-indexmaxchars"></a>
- `indexMaxChars?: number` — Largest size of the `MEMORY.md` index section, in characters.
<a id="member-mode"></a>
- `mode?: AmrSyncMode` — `add-only` keeps graph data; `reconcile` lets the file win.
<a id="member-dryrun"></a>
- `dryRun?: boolean` — True writes nothing. The report is the same as a real run.
<a id="member-namespace"></a>
- `namespace?: string` — Namespace prefix of entity names, without the trailing slash. The sync normalises the namespace to NFC.
<a id="member-now"></a>
- `now?: Date` — Clock for validity checks and dates. Defaults to the current time.
<a id="member-runner"></a>
- `runner?: GitRunner` — Git runner of the repository. The runner is required when `dryRun` is false.

## See Also

[`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md) · [`AmrExportReport`](AmrExportReport.md) · [`AmrFileReport`](AmrFileReport.md) · [`AmrImportEntity`](AmrImportEntity.md) · [`AmrImportOptions`](AmrImportOptions.md) · [`AmrImportReport`](AmrImportReport.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrSync.ts#L27`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrSync.ts#L27)

<!-- END GENERATED -->
