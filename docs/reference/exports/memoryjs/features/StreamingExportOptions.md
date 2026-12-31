[MemoryJS Reference](../../index.md) / [features](index.md) / StreamingExportOptions

# StreamingExportOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/features/StreamingExporter.ts:18`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/StreamingExporter.ts#L18)

**Usage**

```ts
type StreamingExportOptions
```

Per-call options for streaming exports; `redactPii` masks PII in a per-entity copy and never changes the graph; `importable` makes `streamCSV` write the CSV that `IOManager.importGraph` reads; `includeRestricted: true` lets `streamCSV` write restricted entities (`isRestricted`).

## Import

```ts
import type { StreamingExportOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type StreamingExportOptions = LongRunningOperationOptions & { redactPii?: boolean; importable?: boolean; includeRestricted?: boolean };
```

## See Also

[`StreamingExporter`](StreamingExporter.md) · [`StreamResult`](StreamResult.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/StreamingExporter.ts#L18`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/StreamingExporter.ts#L18)

<!-- END GENERATED -->
