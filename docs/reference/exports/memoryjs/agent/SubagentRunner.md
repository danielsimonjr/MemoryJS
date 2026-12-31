[MemoryJS Reference](../../index.md) / [agent](index.md) / SubagentRunner

# SubagentRunner

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/harness/ConcurrencyLimiter.ts:71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/ConcurrencyLimiter.ts#L71)

**Usage**

```ts
interface SubagentRunner
```

Runs subagent tasks, possibly in another process.

## Import

```ts
import type { SubagentRunner } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SubagentRunner
```

## Public Members

<a id="member-run"></a>
- `run<T>(task: SubagentTask, signal?: AbortSignal): Promise<T>` — Run one task.

## See Also

[`AbortError`](AbortError.md) · [`ConcurrencyStats`](ConcurrencyStats.md) · [`InProcessSubagentRunner`](InProcessSubagentRunner.md) · [`runAll`](runAll.md) · [`RunAllOptions`](RunAllOptions.md) · [`runAllWithStats`](runAllWithStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/ConcurrencyLimiter.ts#L71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/ConcurrencyLimiter.ts#L71)

<!-- END GENERATED -->
