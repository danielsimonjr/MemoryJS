[MemoryJS Reference](../../index.md) / [agent](index.md) / RunAllOptions

# RunAllOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/harness/ConcurrencyLimiter.ts:50`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/ConcurrencyLimiter.ts#L50)

**Usage**

```ts
interface RunAllOptions
```

Options for `runAll` and `runAllWithStats`.

## Import

```ts
import type { RunAllOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RunAllOptions
```

## Public Members

<a id="member-concurrency"></a>
- `concurrency: number` — Maximum number of items in flight. Must be a positive safe integer.
<a id="member-signal"></a>
- `signal?: AbortSignal` — Cancels queued items at once. In-flight items receive it too; any still running at abort resolve as `AbortError` immediately and their late results are ignored.

## See Also

[`AbortError`](AbortError.md) · [`ConcurrencyStats`](ConcurrencyStats.md) · [`InProcessSubagentRunner`](InProcessSubagentRunner.md) · [`runAll`](runAll.md) · [`runAllWithStats`](runAllWithStats.md) · [`RunResult`](RunResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/ConcurrencyLimiter.ts#L50`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/ConcurrencyLimiter.ts#L50)

<!-- END GENERATED -->
