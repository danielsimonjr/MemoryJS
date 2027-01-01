[MemoryJS Reference](../../index.md) / [types](index.md) / PGRefinementMode

# PGRefinementMode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/proceduralGraph.ts:82`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L82)

**Usage**

```ts
type PGRefinementMode
```

Refinement strategy: start from a static or an empty graph, and refine one time or incrementally.

## Import

```ts
import type { PGRefinementMode } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type PGRefinementMode = 'static_onetime' | 'static_incremental' | 'scratch_onetime' | 'scratch_incremental';
```

## See Also

[`PG_BUILT_IN_RELATIONS`](PG_BUILT_IN_RELATIONS.md) · [`PGBuiltInRelation`](PGBuiltInRelation.md) · [`PGConstructionMode`](PGConstructionMode.md) · [`PGCyclePolicy`](PGCyclePolicy.md) · [`PGDiagnostic`](PGDiagnostic.md) · [`PGEdge`](PGEdge.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/proceduralGraph.ts#L82`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L82)

<!-- END GENERATED -->
