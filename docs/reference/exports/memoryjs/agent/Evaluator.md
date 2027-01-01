[MemoryJS Reference](../../index.md) / [agent](index.md) / Evaluator

# Evaluator

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/evaluation/Evaluator.ts:118`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/Evaluator.ts#L118)

**Usage**

```ts
new Evaluator()
```

Runs solvers and judges over tasks and aggregates the results.

## Import

```ts
import { Evaluator } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class Evaluator
new Evaluator(): Evaluator
```

## Public Members

<a id="member-evaluate"></a>
- `evaluate(tasks: TaskRecord[], solver: Solver, judge: RubricJudge, options?: EvaluateOptions): Promise<EvaluateResult>` — Evaluate tasks: solve, judge, and aggregate. A task with an empty rubric counts as not all-passing with a weighted fraction of 0. A non-finite or negative criterion weight is replaced by 1 and noted on that criterion.

## See Also

[`EvaluateOptions`](EvaluateOptions.md) · [`EvaluateResult`](EvaluateResult.md) · [`Solver`](Solver.md) · [`stratifiedSplit`](stratifiedSplit.md) · [`StratifiedSplitOptions`](StratifiedSplitOptions.md) · [`StratifiedSplitResult`](StratifiedSplitResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/Evaluator.ts#L118`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/Evaluator.ts#L118)

<!-- END GENERATED -->
