[MemoryJS Reference](../../index.md) / [agent](index.md) / Solver

# Solver

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/evaluation/Evaluator.ts:25`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/Evaluator.ts#L25)

**Usage**

```ts
type Solver
```

Solver: produces an answer for one task.

## Import

```ts
import type { Solver } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type Solver = (
  task: TaskRecord,
  context: { knowledge?: string; signal?: AbortSignal },
) => Promise<string>;
```

## See Also

[`EvaluateOptions`](EvaluateOptions.md) · [`EvaluateResult`](EvaluateResult.md) · [`Evaluator`](Evaluator.md) · [`stratifiedSplit`](stratifiedSplit.md) · [`StratifiedSplitOptions`](StratifiedSplitOptions.md) · [`StratifiedSplitResult`](StratifiedSplitResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/Evaluator.ts#L25`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/Evaluator.ts#L25)

<!-- END GENERATED -->
