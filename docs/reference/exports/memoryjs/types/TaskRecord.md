[MemoryJS Reference](../../index.md) / [types](index.md) / TaskRecord

# TaskRecord

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/learning.ts:175`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/learning.ts#L175)

**Usage**

```ts
interface TaskRecord
```

Persisted task: an input plus the rubric used to judge its answer.

## Import

```ts
import type { TaskRecord } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface TaskRecord
```

## Public Members

<a id="member-id"></a>
- `id: string` — Stable task identifier (`task-<shortId>`).
<a id="member-input"></a>
- `input: string` — Task input text.
<a id="member-category"></a>
- `category?: string` — Optional category used for stratification.
<a id="member-tags"></a>
- `tags?: string[]` — Optional free-form tags.
<a id="member-tools"></a>
- `tools?: string[]` — Optional tools the task exercises.
<a id="member-difficulty"></a>
- `difficulty?: string` — Optional difficulty label.
<a id="member-sources"></a>
- `sources?: SkillSource[]` — Sources the task is grounded in.
<a id="member-rubric"></a>
- `rubric: Criterion[]` — Rubric criteria.

## See Also

[`Criterion`](Criterion.md) · [`CriterionResult`](CriterionResult.md) · [`Diagnosis`](Diagnosis.md) · [`DiagnosisKind`](DiagnosisKind.md) · [`EvalMetrics`](EvalMetrics.md) · [`Feedback`](Feedback.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/learning.ts#L175`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/learning.ts#L175)

<!-- END GENERATED -->
