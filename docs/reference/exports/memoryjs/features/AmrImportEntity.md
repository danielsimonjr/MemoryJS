[MemoryJS Reference](../../index.md) / [features](index.md) / AmrImportEntity

# AmrImportEntity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/AmrSync.ts:122`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrSync.ts#L122)

**Usage**

```ts
interface AmrImportEntity
```

One entity entry of {@link importAmr}.

## Import

```ts
import type { AmrImportEntity } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface AmrImportEntity
```

## Public Members

<a id="member-name"></a>
- `name: string` — Entity name, with the namespace applied.
<a id="member-file"></a>
- `file: string` — Repo-relative path with `/`.
<a id="member-action"></a>
- `action: "error" | "create" | "update" | "unchanged"` — What the import does with the entity.
<a id="member-error"></a>
- `error?: string` — Reason of an error.

## See Also

[`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md) · [`AmrExportReport`](AmrExportReport.md) · [`AmrFileReport`](AmrFileReport.md) · [`AmrImportOptions`](AmrImportOptions.md) · [`AmrImportReport`](AmrImportReport.md) · [`amrPathForEntity`](amrPathForEntity.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrSync.ts#L122`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/AmrSync.ts#L122)

<!-- END GENERATED -->
