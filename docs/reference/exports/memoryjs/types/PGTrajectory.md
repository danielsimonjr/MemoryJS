[MemoryJS Reference](../../index.md) / [types](index.md) / PGTrajectory

# PGTrajectory

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/proceduralGraph.ts:127`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L127)

**Usage**

```ts
interface PGTrajectory
```

The recorded steps and score of one task run against one graph revision.

## Import

```ts
import type { PGTrajectory } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PGTrajectory
```

## Public Members

<a id="member-taskid"></a>
- `taskId: string` — *Unverified: no doc comment*
<a id="member-revisionid"></a>
- `revisionId: string` — *Unverified: no doc comment*
<a id="member-steps"></a>
- `steps: PGTraceStep[]` — *Unverified: no doc comment*
<a id="member-score"></a>
- `score: number` — *Unverified: no doc comment*
<a id="member-outcome"></a>
- `outcome?: "failure" | "success" | "unknown"` — *Unverified: no doc comment*

## See Also

[`PG_BUILT_IN_RELATIONS`](PG_BUILT_IN_RELATIONS.md) · [`PGBuiltInRelation`](PGBuiltInRelation.md) · [`PGConstructionMode`](PGConstructionMode.md) · [`PGCyclePolicy`](PGCyclePolicy.md) · [`PGDiagnostic`](PGDiagnostic.md) · [`PGEdge`](PGEdge.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/proceduralGraph.ts#L127`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L127)

<!-- END GENERATED -->
