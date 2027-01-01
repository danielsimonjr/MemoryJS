[MemoryJS Reference](../../index.md) / [types](index.md) / TagAlias

# TagAlias

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1156`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1156)

**Usage**

```ts
interface TagAlias
```

Represents a tag alias (synonym) mapping.

## Import

```ts
import type { TagAlias } from '@danielsimonjr/memoryjs';
```

## Details

- Tag aliases allow multiple tag names to map to a canonical tag, enabling synonym support and tag normalization.

### TypeScript signatures

```ts
interface TagAlias
```

## Public Members

<a id="member-alias"></a>
- `alias: string` — The alias (synonym) tag name
<a id="member-canonical"></a>
- `canonical: string` — The canonical (official) tag name this maps to
<a id="member-description"></a>
- `description?: string` — Optional description of the alias relationship
<a id="member-createdat"></a>
- `createdAt: string` — ISO 8601 timestamp when alias was created

## Examples

**In[1]:=**
```ts
const alias: TagAlias = {
  alias: "dev",
  canonical: "developer",
  description: "Short form of developer",
  createdAt: "2024-01-01T00:00:00Z"
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1156`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1156)

<!-- END GENERATED -->
