[MemoryJS Reference](../../index.md) / [types](index.md) / LearningReport

# LearningReport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/learning.ts:137`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L137)

**Usage**

```ts
interface LearningReport
```

Snapshot of learning waste, signal, cost and time (spec RS-23).

## Import

```ts
import type { LearningReport } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface LearningReport
```

## Public Members

<a id="member-stalls"></a>
- `stalls: number` — Sum of queued milliseconds reported by the concurrency limiter.
<a id="member-rework"></a>
- `rework: number` — Repeated solves with an unchanged digest plus repeated diagnoses.
<a id="member-solversignals"></a>
- `solverSignals: number` — Feedback and trace excerpts consumed by the solver side.
<a id="member-learnersignals"></a>
- `learnerSignals: number` — Validation verdicts, source checks and child traces consumed by the learner side.
<a id="member-tokensbyphase"></a>
- `tokensByPhase: Record<LeafPhase, TokenTotals>` — Tokens per phase.
<a id="member-wallclockbyphase"></a>
- `wallClockByPhase: Record<LeafPhase, number>` — Closed wall-clock milliseconds per phase.
<a id="member-rounds"></a>
- `rounds: number` — Rounds recorded.
<a id="member-totaltokens"></a>
- `totalTokens: number` — Input plus output tokens across all phases.
<a id="member-elapsedms"></a>
- `elapsedMs: number` — Milliseconds since the accounting started.

## See Also

[`Criterion`](Criterion.md) · [`CriterionResult`](CriterionResult.md) · [`Diagnosis`](Diagnosis.md) · [`DiagnosisKind`](DiagnosisKind.md) · [`EvalMetrics`](EvalMetrics.md) · [`Feedback`](Feedback.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/learning.ts#L137`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L137)

<!-- END GENERATED -->
