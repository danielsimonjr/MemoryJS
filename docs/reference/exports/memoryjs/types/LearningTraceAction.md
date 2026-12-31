[MemoryJS Reference](../../index.md) / [types](index.md) / LearningTraceAction

# LearningTraceAction

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/learning.ts:238`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L238)

**Usage**

```ts
interface LearningTraceAction
```

One action recorded on a learning trace.

## Import

```ts
import type { LearningTraceAction } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface LearningTraceAction
```

## Public Members

<a id="member-kind"></a>
- `kind: "diagnose" | "edit" | "merge" | "reflect" | "solve" | "split" | "validate"` — Kind of action performed.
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
- Source [`src/types/learning.ts#L238`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L238)

<!-- END GENERATED -->
