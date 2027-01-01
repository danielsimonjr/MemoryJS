[MemoryJS Reference](../../index.md) / [agent](index.md) / EvaluateOptions

# EvaluateOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/evaluation/Evaluator.ts:31`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/Evaluator.ts#L31)

**Usage**

```ts
interface EvaluateOptions
```

Options for Evaluator.evaluate.

## Import

```ts
import type { EvaluateOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EvaluateOptions
```

## Public Members

<a id="member-knowledge"></a>
- `knowledge?: string` — Knowledge text passed to every solver call.
<a id="member-concurrency"></a>
- `concurrency?: number` — Maximum parallel tasks. Defaults to 4.
<a id="member-signal"></a>
- `signal?: AbortSignal` — Abort signal; unstarted tasks are failed with an abort note.

## See Also

[`EvaluateResult`](EvaluateResult.md) · [`Evaluator`](Evaluator.md) · [`Solver`](Solver.md) · [`stratifiedSplit`](stratifiedSplit.md) · [`StratifiedSplitOptions`](StratifiedSplitOptions.md) · [`StratifiedSplitResult`](StratifiedSplitResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/evaluation/Evaluator.ts#L31`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/evaluation/Evaluator.ts#L31)

<!-- END GENERATED -->
