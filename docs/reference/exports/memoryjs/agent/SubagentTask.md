[MemoryJS Reference](../../index.md) / [agent](index.md) / SubagentTask

# SubagentTask

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/harness/ConcurrencyLimiter.ts:61`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/harness/ConcurrencyLimiter.ts#L61)

**Usage**

```ts
interface SubagentTask
```

Work unit handed to a subagent runner.

## Import

```ts
import type { SubagentTask } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface SubagentTask
```

## Public Members

<a id="member-kind"></a>
- `kind: "map" | "learn" | "practice"` — Kind of subagent work.
<a id="member-input"></a>
- `input: unknown` — Task input. Opaque to the runner.
<a id="member-budget"></a>
- `budget?: LearningBudget` — Optional resource limits for the task.

## See Also

[`AbortError`](AbortError.md) · [`ConcurrencyStats`](ConcurrencyStats.md) · [`InProcessSubagentRunner`](InProcessSubagentRunner.md) · [`runAll`](runAll.md) · [`RunAllOptions`](RunAllOptions.md) · [`runAllWithStats`](runAllWithStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/ConcurrencyLimiter.ts#L61`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/harness/ConcurrencyLimiter.ts#L61)

<!-- END GENERATED -->
