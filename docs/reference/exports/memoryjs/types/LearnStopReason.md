[MemoryJS Reference](../../index.md) / [types](index.md) / LearnStopReason

# LearnStopReason

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/learning.ts:104`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L104)

**Usage**

```ts
type LearnStopReason
```

Reason a learning run stopped.

## Import

```ts
import type { LearnStopReason } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type LearnStopReason =
  | 'no-progress'
  | 'budget-rounds'
  | 'budget-tokens'
  | 'budget-time'
  | 'aborted'
  | 'all-pass';
```

## See Also

[`Criterion`](Criterion.md) · [`CriterionResult`](CriterionResult.md) · [`Diagnosis`](Diagnosis.md) · [`DiagnosisKind`](DiagnosisKind.md) · [`EvalMetrics`](EvalMetrics.md) · [`Feedback`](Feedback.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/learning.ts#L104`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L104)

<!-- END GENERATED -->
