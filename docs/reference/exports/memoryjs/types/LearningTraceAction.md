[MemoryJS Reference](../../index.md) / [types](index.md) / LearningTraceAction

# LearningTraceAction

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/learning.ts:238`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/learning.ts#L238)

**Usage**

```ts
interface LearningTraceAction
```

One action recorded on a learning trace.

## Import

```ts
import type { LearningTraceAction } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface LearningTraceAction
```

## Public Members

<a id="member-kind"></a>
- `kind: "merge" | "solve" | "diagnose" | "edit" | "validate" | "split" | "reflect"` — Kind of action performed.
<a id="member-startedat"></a>
- `startedAt: IsoDateTime` — Start timestamp.
<a id="member-endedat"></a>
- `endedAt: IsoDateTime` — End timestamp.
<a id="member-addrs"></a>
- `addrs: string[]` — Interaction-log addresses referenced by the action.
<a id="member-outcome"></a>
- `outcome: string` — Short outcome description.

## See Also

[`Criterion`](Criterion.md) · [`CriterionResult`](CriterionResult.md) · [`Diagnosis`](Diagnosis.md) · [`DiagnosisKind`](DiagnosisKind.md) · [`EvalMetrics`](EvalMetrics.md) · [`Feedback`](Feedback.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/learning.ts#L238`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/learning.ts#L238)

<!-- END GENERATED -->
