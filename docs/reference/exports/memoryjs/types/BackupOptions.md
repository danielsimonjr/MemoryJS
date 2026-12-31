[MemoryJS Reference](../../index.md) / [types](index.md) / BackupOptions

# BackupOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:896`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L896)

**Usage**

```ts
interface BackupOptions
```

Options for backup creation.

## Import

```ts
import type { BackupOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface BackupOptions
```

## Public Members

<a id="member-compress"></a>
- `compress?: boolean` — Whether to compress the backup with brotli (default: true)
<a id="member-description"></a>
- `description?: string` — Optional description for the backup

## Examples

**In[1]:=**
```ts
const options: BackupOptions = {
  compress: true,
  description: 'Pre-migration backup'
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupResult`](BackupResult.md) · [`BatchOperation`](BatchOperation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L896`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L896)

<!-- END GENERATED -->
