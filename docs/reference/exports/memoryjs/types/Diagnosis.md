[MemoryJS Reference](../../index.md) / [types](index.md) / Diagnosis

# Diagnosis

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/learning.ts:66`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/learning.ts#L66)

**Usage**

```ts
interface Diagnosis
```

Diagnosis of one failed task.

## Import

```ts
import type { Diagnosis } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface Diagnosis
```

## Public Members

<a id="member-taskid"></a>
- `taskId: string` — Task that failed.
<a id="member-kind"></a>
- `kind: DiagnosisKind` — Classification of the failure.
<a id="member-summary"></a>
- `summary: string` — Short explanation.
<a id="member-evidenceaddrs"></a>
- `evidenceAddrs: string[]` — Interaction-log addresses supporting the diagnosis.
<a id="member-relatedskillids"></a>
- `relatedSkillIds: SkillId[]` — Skills judged related to the failure.
<a id="member-relatedfailureid"></a>
- `relatedFailureId?: string` — Failure-memory record created for this diagnosis, if any.
<a id="member-confidence"></a>
- `confidence: number` — Confidence in [0, 1].

## See Also

[`Criterion`](Criterion.md) · [`CriterionResult`](CriterionResult.md) · [`DiagnosisKind`](DiagnosisKind.md) · [`EvalMetrics`](EvalMetrics.md) · [`Feedback`](Feedback.md) · [`LeafPhase`](LeafPhase.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/learning.ts#L66`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/learning.ts#L66)

<!-- END GENERATED -->
