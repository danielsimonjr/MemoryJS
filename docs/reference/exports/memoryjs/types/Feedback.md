[MemoryJS Reference](../../index.md) / [types](index.md) / Feedback

# Feedback

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/learning.ts:51`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/learning.ts#L51)

**Usage**

```ts
interface Feedback
```

Judged feedback for one task.

## Import

```ts
import type { Feedback } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface Feedback
```

## Public Members

<a id="member-taskid"></a>
- `taskId: string` — Task the feedback applies to.
<a id="member-criteria"></a>
- `criteria: CriterionResult[]` — Per-criterion results.
<a id="member-allpass"></a>
- `allPass: boolean` — True when every criterion passed.
<a id="member-source"></a>
- `source: "judge" | "human" | "test"` — Who produced the feedback.

## See Also

[`Criterion`](Criterion.md) · [`CriterionResult`](CriterionResult.md) · [`Diagnosis`](Diagnosis.md) · [`DiagnosisKind`](DiagnosisKind.md) · [`EvalMetrics`](EvalMetrics.md) · [`LeafPhase`](LeafPhase.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/learning.ts#L51`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/learning.ts#L51)

<!-- END GENERATED -->
