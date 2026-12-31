[MemoryJS Reference](../../index.md) / [types](index.md) / QueryPlan

# QueryPlan

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2609`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L2609)

**Usage**

```ts
interface QueryPlan
```

Execution plan for a query.

## Import

```ts
import type { QueryPlan } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface QueryPlan
```

## Public Members

<a id="member-originalquery"></a>
- `originalQuery: string` — *Unverified: no doc comment*
<a id="member-subqueries"></a>
- `subQueries: SubQuery[]` — *Unverified: no doc comment*
<a id="member-executionstrategy"></a>
- `executionStrategy: "parallel" | "sequential" | "iterative"` — *Unverified: no doc comment*
<a id="member-mergestrategy"></a>
- `mergeStrategy: "union" | "intersection" | "weighted"` — *Unverified: no doc comment*
<a id="member-estimatedcomplexity"></a>
- `estimatedComplexity: number` — *Unverified: no doc comment*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2609`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L2609)

<!-- END GENERATED -->
