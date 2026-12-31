[MemoryJS Reference](../../index.md) / [agent](index.md) / stratifiedSplit

# stratifiedSplit

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/evaluation/Evaluator.ts:234`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/Evaluator.ts#L234)

**Usage**

```ts
stratifiedSplit(tasks, options)
```

Split tasks into train and test sets, stratified and reproducible for a seed.

## Import

```ts
import { stratifiedSplit } from '@danielsimonjr/memoryjs';
```

## Details

- Each stratum is shuffled with a seeded PRNG and about `testFraction` of it goes to test. A stratum of two or more tasks always has at least one task on each side.
- **Param:** tasks - Tasks to split
- **Param:** options - Fraction, stratification mode, seed and optional prior
- **Returns:** Train and test task lists, each in input order

## TypeScript Signatures

```ts
function stratifiedSplit(tasks: TaskRecord[], options: StratifiedSplitOptions): StratifiedSplitResult
```

## See Also

[`EvaluateOptions`](EvaluateOptions.md) · [`EvaluateResult`](EvaluateResult.md) · [`Evaluator`](Evaluator.md) · [`Solver`](Solver.md) · [`StratifiedSplitOptions`](StratifiedSplitOptions.md) · [`StratifiedSplitResult`](StratifiedSplitResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/Evaluator.ts#L234`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/Evaluator.ts#L234)

<!-- END GENERATED -->
