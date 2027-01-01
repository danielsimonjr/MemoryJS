[MemoryJS Reference](../../index.md) / [types](index.md) / SolveResult

# SolveResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/learning.ts:31`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L31)

**Usage**

```ts
interface SolveResult
```

Output of one solver call.

## Import

```ts
import type { SolveResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SolveResult
```

## Public Members

<a id="member-answer"></a>
- `answer: string` — The solver's answer text.
<a id="member-traceaddrs"></a>
- `traceAddrs: string[]` — Interaction-log addresses of the solver's trace (never inline output).
<a id="member-tokens"></a>
- `tokens?: { input: number; output: number; }` — Optional token usage.

## See Also

[`Criterion`](Criterion.md) · [`CriterionResult`](CriterionResult.md) · [`Diagnosis`](Diagnosis.md) · [`DiagnosisKind`](DiagnosisKind.md) · [`EvalMetrics`](EvalMetrics.md) · [`Feedback`](Feedback.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/learning.ts#L31`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/learning.ts#L31)

<!-- END GENERATED -->
