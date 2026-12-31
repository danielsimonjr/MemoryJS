[MemoryJS Reference](../../index.md) / [types](index.md) / LeafState

# LeafState

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/learning.ts:218`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L218)

**Usage**

```ts
interface LeafState
```

Persisted state of a leaf learner, stored on its learning trace.

## Import

```ts
import type { LeafState } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface LeafState
```

## Public Members

<a id="member-traceid"></a>
- `traceId: string` — Root learning-trace entity name.
<a id="member-round"></a>
- `round: number` — Current round (0-based).
<a id="member-phase"></a>
- `phase: LeafPhase` — Current phase.
<a id="member-pending"></a>
- `pending: string[]` — Task identifiers awaiting results.
<a id="member-results"></a>
- `results: Record<string, SolveResult>` — Solver results keyed by task id.
<a id="member-feedback"></a>
- `feedback: Record<string, Feedback>` — Judged feedback keyed by task id.
<a id="member-revisionid"></a>
- `revisionId?: string` — Revision produced in this round, if any.
<a id="member-stop"></a>
- `stop?: LearnStopReason` — Stop reason once the learner is done.

## See Also

[`Criterion`](Criterion.md) · [`CriterionResult`](CriterionResult.md) · [`Diagnosis`](Diagnosis.md) · [`DiagnosisKind`](DiagnosisKind.md) · [`EvalMetrics`](EvalMetrics.md) · [`Feedback`](Feedback.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/learning.ts#L218`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L218)

<!-- END GENERATED -->
