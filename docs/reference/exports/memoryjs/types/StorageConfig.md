[MemoryJS Reference](../../index.md) / [types](index.md) / StorageConfig

# StorageConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1190`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L1190)

**Usage**

```ts
interface StorageConfig
```

Storage configuration options.

## Import

```ts
import type { StorageConfig } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface StorageConfig
```

## Public Members

<a id="member-type"></a>
- `type: "jsonl" | "sqlite" | "postgres" | "postgresql"` — Storage type: 'jsonl', 'sqlite', or 'postgres' / 'postgresql'
<a id="member-path"></a>
- `path: string` — Path to storage file (or Postgres connection string when type === 'postgres')

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1190`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L1190)

<!-- END GENERATED -->
