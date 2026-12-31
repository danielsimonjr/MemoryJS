[MemoryJS Reference](../../index.md) / [agent](index.md) / LearnTaskInput

# LearnTaskInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/InProcessLearnHandler.ts:45`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/InProcessLearnHandler.ts#L45)

**Usage**

```ts
interface LearnTaskInput
```

Input of a `kind: 'learn'` task handled by {@link createInProcessLearnHandler}.

## Import

```ts
import type { LearnTaskInput } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface LearnTaskInput
```

## Public Members

<a id="member-childtraceid"></a>
- `childTraceId: string` — Child trace to drive to completion.

## See Also

[`ChildDriverSource`](ChildDriverSource.md) · [`createInProcessLearnHandler`](createInProcessLearnHandler.md) · [`DEFAULT_CHILD_CONCURRENCY`](DEFAULT_CHILD_CONCURRENCY.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/InProcessLearnHandler.ts#L45`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/InProcessLearnHandler.ts#L45)

<!-- END GENERATED -->
