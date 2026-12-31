[MemoryJS Reference](../../index.md) / [agent](index.md) / EvaluateResult

# EvaluateResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/evaluation/Evaluator.ts:41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/Evaluator.ts#L41)

**Usage**

```ts
interface EvaluateResult
```

Result of Evaluator.evaluate.

## Import

```ts
import type { EvaluateResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EvaluateResult
```

## Public Members

<a id="member-metrics"></a>
- `metrics: EvalMetrics` — Aggregate metrics.
<a id="member-feedback"></a>
- `feedback: Feedback[]` — Per-task feedback, in input order.

## See Also

[`EvaluateOptions`](EvaluateOptions.md) · [`Evaluator`](Evaluator.md) · [`Solver`](Solver.md) · [`stratifiedSplit`](stratifiedSplit.md) · [`StratifiedSplitOptions`](StratifiedSplitOptions.md) · [`StratifiedSplitResult`](StratifiedSplitResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/Evaluator.ts#L41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/Evaluator.ts#L41)

<!-- END GENERATED -->
