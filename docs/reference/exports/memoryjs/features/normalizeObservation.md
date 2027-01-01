[MemoryJS Reference](../../index.md) / [features](index.md) / normalizeObservation

# normalizeObservation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/AmrSync.ts:192`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrSync.ts#L192)

**Usage**

```ts
normalizeObservation(s)
```

Normalise an observation for matching. Each run of whitespace and line separators becomes one space, and the result is trimmed.

## Import

```ts
import { normalizeObservation } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** s - Observation text.
- **Returns:** The normalised text.

### TypeScript signatures

```ts
function normalizeObservation(s: string): string
```

## See Also

[`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md) · [`AmrExportReport`](AmrExportReport.md) · [`AmrFileReport`](AmrFileReport.md) · [`AmrImportEntity`](AmrImportEntity.md) · [`AmrImportOptions`](AmrImportOptions.md) · [`AmrImportReport`](AmrImportReport.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/AmrSync.ts#L192`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/AmrSync.ts#L192)

<!-- END GENERATED -->
