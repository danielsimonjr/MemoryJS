[MemoryJS Reference](../../index.md) / [features](index.md) / amrPathForEntity

# amrPathForEntity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrSync.ts:307`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrSync.ts#L307)

**Usage**

```ts
amrPathForEntity(entity, namespace?)
```

Give the base path of an entity that has no file.

## Import

```ts
import { amrPathForEntity } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** entity - Entity; its name and type are used.
- **Param:** namespace - Namespace prefix, stripped first when the name starts with it.
- **Returns:** The path with `/` and `.md`.

### TypeScript signatures

```ts
function amrPathForEntity(entity: Entity, namespace?: string): string
```

## See Also

[`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md) · [`AmrExportReport`](AmrExportReport.md) · [`AmrFileReport`](AmrFileReport.md) · [`AmrImportEntity`](AmrImportEntity.md) · [`AmrImportOptions`](AmrImportOptions.md) · [`AmrImportReport`](AmrImportReport.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrSync.ts#L307`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrSync.ts#L307)

<!-- END GENERATED -->
