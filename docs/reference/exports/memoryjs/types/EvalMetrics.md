[MemoryJS Reference](../../index.md) / [types](index.md) / EvalMetrics

# EvalMetrics

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/learning.ts:203`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/learning.ts#L203)

**Usage**

```ts
interface EvalMetrics
```

Aggregate evaluation metrics over a set of tasks.

## Import

```ts
import type { EvalMetrics } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface EvalMetrics
```

## Public Members

<a id="member-tasks"></a>
- `tasks: number` — Number of tasks evaluated.
<a id="member-allpass"></a>
- `allPass: number` — Fraction of tasks with every criterion passed.
<a id="member-meancriteria"></a>
- `meanCriteria: number` — Mean over tasks of the per-task criteria pass fraction.
<a id="member-bycategory"></a>
- `byCategory: Record<string, { tasks: number; allPass: number; meanCriteria: number; }>` — Per-category breakdown.

## See Also

[`Criterion`](Criterion.md) · [`CriterionResult`](CriterionResult.md) · [`Diagnosis`](Diagnosis.md) · [`DiagnosisKind`](DiagnosisKind.md) · [`Feedback`](Feedback.md) · [`LeafPhase`](LeafPhase.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/learning.ts#L203`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/learning.ts#L203)

<!-- END GENERATED -->
