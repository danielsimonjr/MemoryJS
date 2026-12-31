[MemoryJS Reference](../../index.md) / [types](index.md) / SearchResult

# SearchResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:478`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L478)

**Usage**

```ts
interface SearchResult
```

Represents a search result with relevance scoring and match details.

## Import

```ts
import type { SearchResult } from '@danielsimonjr/memoryjs';
```

## Details

- Used by ranked search to return entities sorted by relevance with information about which fields matched the query.

### TypeScript signatures

```ts
interface SearchResult
```

## Public Members

<a id="member-entity"></a>
- `entity: Entity` — The entity that matched the search
<a id="member-score"></a>
- `score: number` — Relevance score (0.0 to 1.0, higher is more relevant)
<a id="member-matchedfields"></a>
- `matchedFields: { name?: boolean; entityType?: boolean; observations?: string[]; }` — Details about which fields matched the search query

## Examples

**In[1]:=**
```ts
const result: SearchResult = {
  entity: { name: "Alice", entityType: "person", observations: ["Developer"] },
  score: 0.85,
  matchedFields: {
    name: true,
    observations: ["Developer"]
  }
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L478`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L478)

<!-- END GENERATED -->
