[MemoryJS Reference](../../index.md) / [agent](index.md) / runAllWithStats

# runAllWithStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/harness/ConcurrencyLimiter.ts:161`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/ConcurrencyLimiter.ts#L161)

**Usage**

```ts
runAllWithStats(items, fn, options)
```

Same as `runAll`, also returning the run's counters.

## Import

```ts
import { runAllWithStats } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** items - Inputs to process
- **Param:** fn - Work for one item
- **Param:** options - Concurrency limit and optional abort signal
- **Returns:** Results in input order, plus `ConcurrencyStats` for the run
- **Throws:** KnowledgeGraphError (as a rejection) when `concurrency` is not a positive safe integer

### TypeScript signatures

```ts
function runAllWithStats<T, R>(items: T[], fn: (item: T, index: number, signal: AbortSignal) => Promise<R>, options: RunAllOptions): Promise<{ results: Array<RunResult<R>>; stats: ConcurrencyStats; }>
```

## See Also

[`AbortError`](AbortError.md) · [`ConcurrencyStats`](ConcurrencyStats.md) · [`InProcessSubagentRunner`](InProcessSubagentRunner.md) · [`runAll`](runAll.md) · [`RunAllOptions`](RunAllOptions.md) · [`RunResult`](RunResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/ConcurrencyLimiter.ts#L161`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/ConcurrencyLimiter.ts#L161)

<!-- END GENERATED -->
