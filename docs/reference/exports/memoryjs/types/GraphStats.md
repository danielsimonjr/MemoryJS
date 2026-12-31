[MemoryJS Reference](../../index.md) / [types](index.md) / GraphStats

# GraphStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:663`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L663)

**Usage**

```ts
interface GraphStats
```

Comprehensive statistics about the knowledge graph.

## Import

```ts
import type { GraphStats } from '@danielsimonjr/memoryjs';
```

## Details

- Provides counts, type distributions, and temporal information about entities and relations in the graph.

### TypeScript signatures

```ts
interface GraphStats
```

## Public Members

<a id="member-totalentities"></a>
- `totalEntities: number` — Total number of entities in the graph
<a id="member-totalrelations"></a>
- `totalRelations: number` — Total number of relations in the graph
<a id="member-entitytypescounts"></a>
- `entityTypesCounts: Record<string, number>` — Count of entities by type
<a id="member-relationtypescounts"></a>
- `relationTypesCounts: Record<string, number>` — Count of relations by type
<a id="member-oldestentity"></a>
- `oldestEntity?: { name: string; date: string; }` — Information about the oldest entity (by createdAt)
<a id="member-newestentity"></a>
- `newestEntity?: { name: string; date: string; }` — Information about the newest entity (by createdAt)
<a id="member-oldestrelation"></a>
- `oldestRelation?: { from: string; to: string; relationType: string; date: string; }` — Information about the oldest relation (by createdAt)
<a id="member-newestrelation"></a>
- `newestRelation?: { from: string; to: string; relationType: string; date: string; }` — Information about the newest relation (by createdAt)
<a id="member-entitydaterange"></a>
- `entityDateRange?: { earliest: string; latest: string; }` — Date range of all entities
<a id="member-relationdaterange"></a>
- `relationDateRange?: { earliest: string; latest: string; }` — Date range of all relations
<a id="member-cachestats"></a>
- `cacheStats?: CacheCompressionStats` — Cache compression statistics (optional, only when CompressedCache is used)

## Examples

**In[1]:=**
```ts
const stats: GraphStats = {
  totalEntities: 150,
  totalRelations: 320,
  entityTypesCounts: { person: 50, project: 30, concept: 70 },
  relationTypesCounts: { works_on: 100, manages: 20, related_to: 200 },
  oldestEntity: { name: "Alice", date: "2024-01-01T00:00:00Z" },
  newestEntity: { name: "Bob", date: "2024-12-31T23:59:59Z" },
  entityDateRange: { earliest: "2024-01-01T00:00:00Z", latest: "2024-12-31T23:59:59Z" },
  cacheStats: { totalEntries: 150, compressedEntries: 50, uncompressedEntries: 100, estimatedMemorySaved: 250000 }
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L663`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L663)

<!-- END GENERATED -->
