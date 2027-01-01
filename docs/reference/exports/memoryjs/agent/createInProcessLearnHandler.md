[MemoryJS Reference](../../index.md) / [agent](index.md) / createInProcessLearnHandler

# createInProcessLearnHandler

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/learning/InProcessLearnHandler.ts:64`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/InProcessLearnHandler.ts#L64)

**Usage**

```ts
createInProcessLearnHandler(source, deps)
```

Create a handler that drives a child run to completion in this process.

## Import

```ts
import { createInProcessLearnHandler } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** source - Learning loop (or any source of child drivers).
- **Param:** deps - Solver and judge the child calls use, plus an optional abort signal.
- **Returns:** A handler for the `learn` kind. It resolves to `{ childTraceId, done: true }`.
- **Throws:** TypeError (at call time) when the task input has no `childTraceId` string.

### TypeScript signatures

```ts
function createInProcessLearnHandler(source: ChildDriverSource, deps: LearningDeps): SubagentHandler
```

## Examples

**In[1]:=**
```ts
const runner = new InProcessSubagentRunner({ learn: createInProcessLearnHandler(loop, deps) });
await runner.run({ kind: 'learn', input: { childTraceId } });
```
*Not executed during generation.*

## See Also

[`ChildDriverSource`](ChildDriverSource.md) · [`DEFAULT_CHILD_CONCURRENCY`](DEFAULT_CHILD_CONCURRENCY.md) · [`LearnTaskInput`](LearnTaskInput.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/InProcessLearnHandler.ts#L64`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/InProcessLearnHandler.ts#L64)

<!-- END GENERATED -->
