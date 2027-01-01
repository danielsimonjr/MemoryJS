[MemoryJS Reference](../../index.md) / [agent](index.md) / runAll

# runAll

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/harness/ConcurrencyLimiter.ts:143`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/ConcurrencyLimiter.ts#L143)

**Usage**

```ts
runAll(items, fn, options)
```

Run `fn` over `items` with at most `concurrency` calls in flight.

## Import

```ts
import { runAll } from '@danielsimonjr/memoryjs';
```

## Details

- Results keep the input order. An item error is captured in its result and never rejects the call. On abort, queued and in-flight items resolve as `AbortError` at once, so the returned promise settles even when `fn` ignores the signal. Late results of abandoned items are ignored.
- **Param:** items - Inputs to process
- **Param:** fn - Work for one item. Receives the item, its index and the abort signal.
- **Param:** options - Concurrency limit and optional abort signal
- **Returns:** One result per item, in input order
- **Throws:** KnowledgeGraphError (as a rejection) when `concurrency` is not a positive safe integer

### TypeScript signatures

```ts
function runAll<T, R>(items: T[], fn: (item: T, index: number, signal: AbortSignal) => Promise<R>, options: RunAllOptions): Promise<Array<RunResult<R>>>
```

## See Also

[`AbortError`](AbortError.md) · [`ConcurrencyStats`](ConcurrencyStats.md) · [`InProcessSubagentRunner`](InProcessSubagentRunner.md) · [`RunAllOptions`](RunAllOptions.md) · [`runAllWithStats`](runAllWithStats.md) · [`RunResult`](RunResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/ConcurrencyLimiter.ts#L143`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/ConcurrencyLimiter.ts#L143)

<!-- END GENERATED -->
