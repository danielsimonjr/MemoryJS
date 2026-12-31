[MemoryJS Reference](../../index.md) / [types](index.md) / PGRoundRecord

# PGRoundRecord

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/proceduralGraph.ts:179`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/proceduralGraph.ts#L179)

**Usage**

```ts
interface PGRoundRecord
```

The outcome of one refinement round: the retained and candidate revisions and their scores.

## Import

```ts
import type { PGRoundRecord } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface PGRoundRecord
```

## Public Members

<a id="member-runid"></a>
- `runId: string` — *Unverified: no doc comment*
<a id="member-round"></a>
- `round: number` — *Unverified: no doc comment*
<a id="member-retainedrevisionid"></a>
- `retainedRevisionId: string` — *Unverified: no doc comment*
<a id="member-candidaterevisionid"></a>
- `candidateRevisionId?: string` — *Unverified: no doc comment*
<a id="member-outcome"></a>
- `outcome: "accepted" | "rejected-validation" | "rejected-structural" | "evaluation-error" | "conflict"` — *Unverified: no doc comment*
<a id="member-baselinemean"></a>
- `baselineMean: number` — *Unverified: no doc comment*
<a id="member-candidatemean"></a>
- `candidateMean: number` — *Unverified: no doc comment*
<a id="member-diagnostics"></a>
- `diagnostics: PGDiagnostic[]` — *Unverified: no doc comment*
<a id="member-repairs"></a>
- `repairs: { source: string; target: string; relation: string; }[]` — *Unverified: no doc comment*
<a id="member-startedat"></a>
- `startedAt: string` — *Unverified: no doc comment*
<a id="member-finishedat"></a>
- `finishedAt: string` — *Unverified: no doc comment*
<a id="member-causedbyfailureid"></a>
- `causedByFailureId?: string` — FailureRecord.id when this round was written by `applyGuardedEdit`.

## See Also

[`PG_BUILT_IN_RELATIONS`](PG_BUILT_IN_RELATIONS.md) · [`PGBuiltInRelation`](PGBuiltInRelation.md) · [`PGConstructionMode`](PGConstructionMode.md) · [`PGCyclePolicy`](PGCyclePolicy.md) · [`PGDiagnostic`](PGDiagnostic.md) · [`PGEdge`](PGEdge.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/proceduralGraph.ts#L179`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/proceduralGraph.ts#L179)

<!-- END GENERATED -->
