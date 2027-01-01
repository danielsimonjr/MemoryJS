[MemoryJS Reference](../../index.md) / [agent](index.md) / InProcessSubagentRunner

# InProcessSubagentRunner

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/harness/ConcurrencyLimiter.ts:86`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/ConcurrencyLimiter.ts#L86)

**Usage**

```ts
new InProcessSubagentRunner(handlers)
```

Runs subagent tasks by calling a handler map in the current process.

## Import

```ts
import { InProcessSubagentRunner } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class InProcessSubagentRunner
new InProcessSubagentRunner(handlers: Partial<Record<SubagentTask['kind'], SubagentHandler>>): InProcessSubagentRunner
```

## Public Members

<a id="member-run"></a>
- `run<T>(task: SubagentTask, signal?: AbortSignal): Promise<T>` — Run one task with the handler registered for its kind.

## See Also

[`AbortError`](AbortError.md) · [`ConcurrencyStats`](ConcurrencyStats.md) · [`runAll`](runAll.md) · [`RunAllOptions`](RunAllOptions.md) · [`runAllWithStats`](runAllWithStats.md) · [`RunResult`](RunResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/ConcurrencyLimiter.ts#L86`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/ConcurrencyLimiter.ts#L86)

<!-- END GENERATED -->
