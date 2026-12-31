[MemoryJS Reference](../../index.md) / [types](index.md) / Criterion

# Criterion

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/learning.ts:159`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/learning.ts#L159)

**Usage**

```ts
interface Criterion
```

One rubric criterion of a task.

## Import

```ts
import type { Criterion } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface Criterion
```

## Public Members

<a id="member-id"></a>
- `id: string` — Stable criterion identifier.
<a id="member-text"></a>
- `text: string` — Human-readable criterion text.
<a id="member-kind"></a>
- `kind: "number" | "document" | "fact" | "set-exact" | "set-precision" | "free"` — How the criterion is checked.
<a id="member-expected"></a>
- `expected?: string | number | string[]` — Expected value, where the kind needs one.
<a id="member-tolerance"></a>
- `tolerance?: number` — Numeric tolerance for `number` criteria.
<a id="member-weight"></a>
- `weight?: number` — Relative weight of the criterion.

## See Also

[`CriterionResult`](CriterionResult.md) · [`Diagnosis`](Diagnosis.md) · [`DiagnosisKind`](DiagnosisKind.md) · [`EvalMetrics`](EvalMetrics.md) · [`Feedback`](Feedback.md) · [`LeafPhase`](LeafPhase.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/learning.ts#L159`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/learning.ts#L159)

<!-- END GENERATED -->
