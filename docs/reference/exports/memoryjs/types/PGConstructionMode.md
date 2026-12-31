[MemoryJS Reference](../../index.md) / [types](index.md) / PGConstructionMode

# PGConstructionMode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/proceduralGraph.ts:87`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/proceduralGraph.ts#L87)

**Usage**

```ts
type PGConstructionMode
```

Construction strategy for a graph. `fixed_expert` uses an expert graph without refinement.

## Import

```ts
import type { PGConstructionMode } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type PGConstructionMode =
  | 'fixed_expert'
  | 'static_incremental'
  | 'scratch_incremental'
  | 'static_onetime'
  | 'scratch_onetime';
```

## See Also

[`PG_BUILT_IN_RELATIONS`](PG_BUILT_IN_RELATIONS.md) · [`PGBuiltInRelation`](PGBuiltInRelation.md) · [`PGCyclePolicy`](PGCyclePolicy.md) · [`PGDiagnostic`](PGDiagnostic.md) · [`PGEdge`](PGEdge.md) · [`PGEditSet`](PGEditSet.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/proceduralGraph.ts#L87`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/proceduralGraph.ts#L87)

<!-- END GENERATED -->
