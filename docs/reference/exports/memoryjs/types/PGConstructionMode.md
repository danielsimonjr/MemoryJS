[MemoryJS Reference](../../index.md) / [types](index.md) / PGConstructionMode

# PGConstructionMode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/proceduralGraph.ts:87`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L87)

**Usage**

```ts
type PGConstructionMode
```

Construction strategy for a graph. `fixed_expert` uses an expert graph without refinement.

## Import

```ts
import type { PGConstructionMode } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/types/proceduralGraph.ts#L87`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L87)

<!-- END GENERATED -->
