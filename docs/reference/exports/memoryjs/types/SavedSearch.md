[MemoryJS Reference](../../index.md) / [types](index.md) / SavedSearch

# SavedSearch

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:518`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L518)

**Usage**

```ts
interface SavedSearch
```

Represents a saved search query that can be executed repeatedly.

## Import

```ts
import type { SavedSearch } from '@danielsimonjr/memoryjs';
```

## Details

- Saved searches store frequently used queries with their filters, tracking usage statistics for analytics.

### TypeScript signatures

```ts
interface SavedSearch
```

## Public Members

<a id="member-name"></a>
- `name: string` — Unique name for the saved search
<a id="member-description"></a>
- `description?: string` — Optional description of what this search does
<a id="member-query"></a>
- `query: string` — The search query string
<a id="member-tags"></a>
- `tags?: string[]` — Optional tags to filter by
<a id="member-minimportance"></a>
- `minImportance?: number` — Optional minimum importance level (0-10)
<a id="member-maximportance"></a>
- `maxImportance?: number` — Optional maximum importance level (0-10)
<a id="member-entitytype"></a>
- `entityType?: string` — Optional entity type to filter by
<a id="member-createdat"></a>
- `createdAt: string` — ISO 8601 timestamp when search was created
<a id="member-lastused"></a>
- `lastUsed?: string` — ISO 8601 timestamp when search was last executed
<a id="member-usecount"></a>
- `useCount: number` — Number of times this search has been executed

## Examples

**In[1]:=**
```ts
const savedSearch: SavedSearch = {
  name: "high-priority-developers",
  description: "Find all high-priority developer entities",
  query: "developer",
  tags: ["employee"],
  minImportance: 7,
  createdAt: "2024-01-01T00:00:00Z",
  lastUsed: "2024-01-15T00:00:00Z",
  useCount: 42
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L518`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L518)

<!-- END GENERATED -->
