[MemoryJS Reference](../../index.md) / [agent](index.md) / ConcurrencyStats

# ConcurrencyStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/harness/ConcurrencyLimiter.ts:36`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/ConcurrencyLimiter.ts#L36)

**Usage**

```ts
interface ConcurrencyStats
```

Counters from one `runAllWithStats` call.

## Import

```ts
import type { ConcurrencyStats } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ConcurrencyStats
```

## Public Members

<a id="member-started"></a>
- `started: number` — Items whose function was invoked.
<a id="member-settled"></a>
- `settled: number` — Items with a final result (success, failure or abort).
<a id="member-failed"></a>
- `failed: number` — Items whose function threw or rejected.
<a id="member-aborted"></a>
- `aborted: number` — Items cancelled by the abort signal: queued items, plus in-flight items still running at abort.
<a id="member-queuedms"></a>
- `queuedMs: number` — Sum over started items of the milliseconds each waited before starting.

## See Also

[`AbortError`](AbortError.md) · [`InProcessSubagentRunner`](InProcessSubagentRunner.md) · [`runAll`](runAll.md) · [`RunAllOptions`](RunAllOptions.md) · [`runAllWithStats`](runAllWithStats.md) · [`RunResult`](RunResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/ConcurrencyLimiter.ts#L36`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/ConcurrencyLimiter.ts#L36)

<!-- END GENERATED -->
