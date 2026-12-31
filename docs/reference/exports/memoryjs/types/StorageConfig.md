[MemoryJS Reference](../../index.md) / [types](index.md) / StorageConfig

# StorageConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1190`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1190)

**Usage**

```ts
interface StorageConfig
```

Storage configuration options.

## Import

```ts
import type { StorageConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface StorageConfig
```

## Public Members

<a id="member-type"></a>
- `type: "jsonl" | "postgres" | "postgresql" | "sqlite"` — Storage type: 'jsonl', 'sqlite', or 'postgres' / 'postgresql'
<a id="member-path"></a>
- `path: string` — Path to storage file (or Postgres connection string when type === 'postgres')

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1190`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1190)

<!-- END GENERATED -->
