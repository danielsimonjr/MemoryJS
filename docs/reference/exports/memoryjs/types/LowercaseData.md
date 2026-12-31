[MemoryJS Reference](../../index.md) / [types](index.md) / LowercaseData

# LowercaseData

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1176`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1176)

**Usage**

```ts
interface LowercaseData
```

Pre-computed lowercase data for search optimization. Avoids repeated toLowerCase() calls during search operations.

## Import

```ts
import type { LowercaseData } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface LowercaseData
```

## Public Members

<a id="member-name"></a>
- `name: string` — Entity name in lowercase
<a id="member-entitytype"></a>
- `entityType: string` — Entity type in lowercase
<a id="member-observations"></a>
- `observations: string[]` — Array of observations in lowercase
<a id="member-tags"></a>
- `tags: string[]` — Array of tags in lowercase

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1176`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1176)

<!-- END GENERATED -->
