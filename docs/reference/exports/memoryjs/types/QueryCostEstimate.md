[MemoryJS Reference](../../index.md) / [types](index.md) / QueryCostEstimate

# QueryCostEstimate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2391`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L2391)

**Usage**

```ts
interface QueryCostEstimate
```

Phase 10 Sprint 4: Result of query cost estimation.

## Import

```ts
import type { QueryCostEstimate } from '@danielsimonjr/memoryjs';
```

## Details

- Provides information about the estimated cost and complexity of a search query, helping clients choose optimal search methods.

## TypeScript Signatures

```ts
interface QueryCostEstimate
```

## Public Members

<a id="member-method"></a>
- `method: SearchMethod` — The search method being estimated
<a id="member-estimatedtimems"></a>
- `estimatedTimeMs: number` — Estimated execution time in milliseconds
<a id="member-complexity"></a>
- `complexity: "low" | "medium" | "high"` — Query complexity level
<a id="member-entitycount"></a>
- `entityCount: number` — Number of entities in the graph
<a id="member-recommendation"></a>
- `recommendation: string` — Human-readable recommendation
<a id="member-isrecommended"></a>
- `isRecommended: boolean` — Whether this method is recommended for the query

## Examples

**In[1]:=**
```ts
const estimate: QueryCostEstimate = {
  method: 'ranked',
  estimatedTimeMs: 15,
  complexity: 'medium',
  entityCount: 1000,
  recommendation: 'Use ranked search for best relevance'
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2391`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L2391)

<!-- END GENERATED -->
