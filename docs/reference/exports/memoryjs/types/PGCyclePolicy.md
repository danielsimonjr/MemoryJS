[MemoryJS Reference](../../index.md) / [types](index.md) / PGCyclePolicy

# PGCyclePolicy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/proceduralGraph.ts:53`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/proceduralGraph.ts#L53)

**Usage**

```ts
type PGCyclePolicy
```

Action to take when a graph contains a cycle: keep it, repair it, or reject the graph.

## Import

```ts
import type { PGCyclePolicy } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type PGCyclePolicy = 'allow' | 'repair' | 'reject';
```

## See Also

[`PG_BUILT_IN_RELATIONS`](PG_BUILT_IN_RELATIONS.md) · [`PGBuiltInRelation`](PGBuiltInRelation.md) · [`PGConstructionMode`](PGConstructionMode.md) · [`PGDiagnostic`](PGDiagnostic.md) · [`PGEdge`](PGEdge.md) · [`PGEditSet`](PGEditSet.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/proceduralGraph.ts#L53`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/proceduralGraph.ts#L53)

<!-- END GENERATED -->
