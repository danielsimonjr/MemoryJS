[MemoryJS Reference](../../index.md) / [types](index.md) / CriterionResult

# CriterionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/learning.ts:41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L41)

**Usage**

```ts
interface CriterionResult
```

Pass/fail outcome for one criterion of a task.

## Import

```ts
import type { CriterionResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CriterionResult
```

## Public Members

<a id="member-criterionid"></a>
- `criterionId: string` — Identifier of the criterion that was judged.
<a id="member-pass"></a>
- `pass: boolean` — Whether the criterion passed.
<a id="member-note"></a>
- `note?: string` — Optional judge note.

## See Also

[`Criterion`](Criterion.md) · [`Diagnosis`](Diagnosis.md) · [`DiagnosisKind`](DiagnosisKind.md) · [`EvalMetrics`](EvalMetrics.md) · [`Feedback`](Feedback.md) · [`LeafPhase`](LeafPhase.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/learning.ts#L41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L41)

<!-- END GENERATED -->
