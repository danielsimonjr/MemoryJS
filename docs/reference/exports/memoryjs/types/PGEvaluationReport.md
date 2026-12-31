[MemoryJS Reference](../../index.md) / [types](index.md) / PGEvaluationReport

# PGEvaluationReport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/proceduralGraph.ts:149`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L149)

**Usage**

```ts
interface PGEvaluationReport
```

Scores of one graph revision across a task set.

## Import

```ts
import type { PGEvaluationReport } from '@danielsimonjr/memoryjs';
```

## Details

- `incomplete` is true when one or more tasks did not produce a score.

### TypeScript signatures

```ts
interface PGEvaluationReport
```

## Public Members

<a id="member-fingerprint"></a>
- `fingerprint: string` — *Unverified: no doc comment*
<a id="member-graphdigest"></a>
- `graphDigest: string` — *Unverified: no doc comment*
<a id="member-taskcount"></a>
- `taskCount: number` — *Unverified: no doc comment*
<a id="member-completed"></a>
- `completed: number` — *Unverified: no doc comment*
<a id="member-meanscore"></a>
- `meanScore: number` — *Unverified: no doc comment*
<a id="member-scores"></a>
- `scores: { taskId: string; score: number | null; error?: string; }[]` — *Unverified: no doc comment*
<a id="member-incomplete"></a>
- `incomplete: boolean` — *Unverified: no doc comment*
<a id="member-evaluatedat"></a>
- `evaluatedAt: string` — *Unverified: no doc comment*

## See Also

[`PG_BUILT_IN_RELATIONS`](PG_BUILT_IN_RELATIONS.md) · [`PGBuiltInRelation`](PGBuiltInRelation.md) · [`PGConstructionMode`](PGConstructionMode.md) · [`PGCyclePolicy`](PGCyclePolicy.md) · [`PGDiagnostic`](PGDiagnostic.md) · [`PGEdge`](PGEdge.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/proceduralGraph.ts#L149`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L149)

<!-- END GENERATED -->
