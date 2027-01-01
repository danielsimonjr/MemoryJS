[MemoryJS Reference](../../index.md) / [agent](index.md) / StratifiedSplitOptions

# StratifiedSplitOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/evaluation/Evaluator.ts:49`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/Evaluator.ts#L49)

**Usage**

```ts
interface StratifiedSplitOptions
```

Options for stratifiedSplit.

## Import

```ts
import type { StratifiedSplitOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface StratifiedSplitOptions
```

## Public Members

<a id="member-testfraction"></a>
- `testFraction: number` — Fraction of each stratum assigned to the test side, in [0, 1].
<a id="member-by"></a>
- `by: "difficulty" | "priorPassRate"` — Stratify by `difficulty`, or by prior pass/fail.
<a id="member-seed"></a>
- `seed: number` — Seed for the deterministic shuffle.
<a id="member-prior"></a>
- `prior?: EvalMetrics | Record<string, boolean>` — Prior outcome, required for `priorPassRate`. A record gives each task's prior pass/fail. An `EvalMetrics` value only has aggregates, so each task is bucketed by its category's `allPass` rate (at least 0.5 is `pass-heavy`, otherwise `fail-heavy`).

## See Also

[`EvaluateOptions`](EvaluateOptions.md) · [`EvaluateResult`](EvaluateResult.md) · [`Evaluator`](Evaluator.md) · [`Solver`](Solver.md) · [`stratifiedSplit`](stratifiedSplit.md) · [`StratifiedSplitResult`](StratifiedSplitResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/Evaluator.ts#L49`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/Evaluator.ts#L49)

<!-- END GENERATED -->
