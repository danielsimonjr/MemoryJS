[MemoryJS Reference](../../index.md) / [types](index.md) / LearnOptions

# LearnOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/learning.ts:84`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L84)

**Usage**

```ts
interface LearnOptions
```

Options accepted by a learning run.

## Import

```ts
import type { LearnOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface LearnOptions
```

## Public Members

<a id="member-taskids"></a>
- `taskIds: string[]` — Tasks to learn from.
<a id="member-budget"></a>
- `budget: LearningBudget` — Resource limits.
<a id="member-split"></a>
- `split?: SplitStrategyName` — Partitioning strategy for recursive learning.
<a id="member-validationsamplesize"></a>
- `validationSampleSize?: number` — Number of previously passing tasks sampled for validation.
<a id="member-validationrepeats"></a>
- `validationRepeats?: number` — Repeats per validated task; a task passes only if it passes every repeat.
<a id="member-concurrency"></a>
- `concurrency?: number` — Maximum parallel solver calls.
<a id="member-leafthreshold"></a>
- `leafThreshold?: number` — Subset size at or below which a leaf learner is used.
<a id="member-maxdepth"></a>
- `maxDepth?: number` — Maximum recursion depth.

## See Also

[`Criterion`](Criterion.md) · [`CriterionResult`](CriterionResult.md) · [`Diagnosis`](Diagnosis.md) · [`DiagnosisKind`](DiagnosisKind.md) · [`EvalMetrics`](EvalMetrics.md) · [`Feedback`](Feedback.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/learning.ts#L84`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L84)

<!-- END GENERATED -->
