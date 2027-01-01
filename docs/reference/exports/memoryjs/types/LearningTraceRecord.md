[MemoryJS Reference](../../index.md) / [types](index.md) / LearningTraceRecord

# LearningTraceRecord

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/learning.ts:252`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L252)

**Usage**

```ts
interface LearningTraceRecord
```

Persisted learning trace node. Solver output is referenced by address, never copied.

## Import

```ts
import type { LearningTraceRecord } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface LearningTraceRecord
```

## Public Members

<a id="member-id"></a>
- `id: string` — Stable identifier (`trace-<shortId>`).
<a id="member-parenttraceid"></a>
- `parentTraceId?: string` — Parent trace identifier, for child traces.
<a id="member-learnerkind"></a>
- `learnerKind: "leaf" | "recursive"` — Kind of learner that produced the trace.
<a id="member-round"></a>
- `round: number` — Round number.
<a id="member-subsetlabel"></a>
- `subsetLabel: string` — Label of the task subset this trace covers.
<a id="member-actions"></a>
- `actions: LearningTraceAction[]` — Recorded actions.
<a id="member-revisionids"></a>
- `revisionIds: string[]` — Revisions produced under this trace.
<a id="member-metrics"></a>
- `metrics: EvalMetrics` — Metrics attached to the trace.

## See Also

[`Criterion`](Criterion.md) · [`CriterionResult`](CriterionResult.md) · [`Diagnosis`](Diagnosis.md) · [`DiagnosisKind`](DiagnosisKind.md) · [`EvalMetrics`](EvalMetrics.md) · [`Feedback`](Feedback.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/learning.ts#L252`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L252)

<!-- END GENERATED -->
