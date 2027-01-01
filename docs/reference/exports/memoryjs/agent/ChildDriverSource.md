[MemoryJS Reference](../../index.md) / [agent](index.md) / ChildDriverSource

# ChildDriverSource

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/InProcessLearnHandler.ts:34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/InProcessLearnHandler.ts#L34)

**Usage**

```ts
interface ChildDriverSource
```

Anything that resolves a child trace id to its driver (the learning loop facade does).

## Import

```ts
import type { ChildDriverSource } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ChildDriverSource
```

## Public Members

<a id="member-childdriver"></a>
- `childDriver(childTraceId: string): Promise<LeafLearner | RecursiveLearner>` — Driver of one child run.

## See Also

[`createInProcessLearnHandler`](createInProcessLearnHandler.md) · [`DEFAULT_CHILD_CONCURRENCY`](DEFAULT_CHILD_CONCURRENCY.md) · [`LearnTaskInput`](LearnTaskInput.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/InProcessLearnHandler.ts#L34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/InProcessLearnHandler.ts#L34)

<!-- END GENERATED -->
