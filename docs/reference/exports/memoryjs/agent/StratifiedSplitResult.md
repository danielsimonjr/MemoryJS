[MemoryJS Reference](../../index.md) / [agent](index.md) / StratifiedSplitResult

# StratifiedSplitResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/evaluation/Evaluator.ts:65`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/Evaluator.ts#L65)

**Usage**

```ts
interface StratifiedSplitResult
```

Result of {@link stratifiedSplit}.

## Import

```ts
import type { StratifiedSplitResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface StratifiedSplitResult
```

## Public Members

<a id="member-train"></a>
- `train: TaskRecord[]` — Tasks on the training side, in input order.
<a id="member-test"></a>
- `test: TaskRecord[]` — Tasks on the test side, in input order.

## See Also

[`EvaluateOptions`](EvaluateOptions.md) · [`EvaluateResult`](EvaluateResult.md) · [`Evaluator`](Evaluator.md) · [`Solver`](Solver.md) · [`stratifiedSplit`](stratifiedSplit.md) · [`StratifiedSplitOptions`](StratifiedSplitOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/Evaluator.ts#L65`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/evaluation/Evaluator.ts#L65)

<!-- END GENERATED -->
