[MemoryJS Reference](../../index.md) / [types](index.md) / QueryPlan

# QueryPlan

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2609`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2609)

**Usage**

```ts
interface QueryPlan
```

Execution plan for a query.

## Import

```ts
import type { QueryPlan } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface QueryPlan
```

## Public Members

<a id="member-originalquery"></a>
- `originalQuery: string` — *Unverified: no doc comment*
<a id="member-subqueries"></a>
- `subQueries: SubQuery[]` — *Unverified: no doc comment*
<a id="member-executionstrategy"></a>
- `executionStrategy: "iterative" | "parallel" | "sequential"` — *Unverified: no doc comment*
<a id="member-mergestrategy"></a>
- `mergeStrategy: "intersection" | "union" | "weighted"` — *Unverified: no doc comment*
<a id="member-estimatedcomplexity"></a>
- `estimatedComplexity: number` — *Unverified: no doc comment*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2609`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2609)

<!-- END GENERATED -->
