[MemoryJS Reference](../../index.md) / [types](index.md) / PGCyclePolicy

# PGCyclePolicy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/proceduralGraph.ts:53`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L53)

**Usage**

```ts
type PGCyclePolicy
```

Action to take when a graph contains a cycle: keep it, repair it, or reject the graph.

## Import

```ts
import type { PGCyclePolicy } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type PGCyclePolicy = 'allow' | 'repair' | 'reject';
```

## See Also

[`PG_BUILT_IN_RELATIONS`](PG_BUILT_IN_RELATIONS.md) · [`PGBuiltInRelation`](PGBuiltInRelation.md) · [`PGConstructionMode`](PGConstructionMode.md) · [`PGDiagnostic`](PGDiagnostic.md) · [`PGEdge`](PGEdge.md) · [`PGEditSet`](PGEditSet.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/proceduralGraph.ts#L53`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L53)

<!-- END GENERATED -->
