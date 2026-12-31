[MemoryJS Reference](../../index.md) / [features](index.md) / MergeStrategy

# MergeStrategy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/features/IOManager.ts:54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/IOManager.ts#L54)

**Usage**

```ts
type MergeStrategy
```

Conflict rule for an import: replace, skip or merge the existing entity, or fail.

## Import

```ts
import type { MergeStrategy } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type MergeStrategy = 'replace' | 'skip' | 'merge' | 'fail';
```

## See Also

[`BackupInfo`](BackupInfo.md) · [`BackupMetadata`](BackupMetadata.md) · [`ExportFormat`](ExportFormat.md) · [`ImportFormat`](ImportFormat.md) · [`IngestInput`](IngestInput.md) · [`IngestOptions`](IngestOptions.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/IOManager.ts#L54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/IOManager.ts#L54)

<!-- END GENERATED -->
