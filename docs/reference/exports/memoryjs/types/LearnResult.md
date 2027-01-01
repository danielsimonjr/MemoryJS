[MemoryJS Reference](../../index.md) / [types](index.md) / LearnResult

# LearnResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/learning.ts:113`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L113)

**Usage**

```ts
interface LearnResult
```

Summary returned by a completed learning run.

## Import

```ts
import type { LearnResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface LearnResult
```

## Public Members

<a id="member-snapshotid"></a>
- `snapshotId: string` — Snapshot id of the final knowledge repository.
<a id="member-traceid"></a>
- `traceId: string` — Root learning-trace entity name.
<a id="member-before"></a>
- `before: EvalMetrics` — Metrics before learning.
<a id="member-after"></a>
- `after: EvalMetrics` — Metrics after learning.
<a id="member-stoppedbecause"></a>
- `stoppedBecause: LearnStopReason` — Why the run stopped.
<a id="member-report"></a>
- `report?: LearningReport` — Learning waste, signal, cost and time of the run (spec RS-23). Optional and additive.

## See Also

[`Criterion`](Criterion.md) · [`CriterionResult`](CriterionResult.md) · [`Diagnosis`](Diagnosis.md) · [`DiagnosisKind`](DiagnosisKind.md) · [`EvalMetrics`](EvalMetrics.md) · [`Feedback`](Feedback.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/learning.ts#L113`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L113)

<!-- END GENERATED -->
