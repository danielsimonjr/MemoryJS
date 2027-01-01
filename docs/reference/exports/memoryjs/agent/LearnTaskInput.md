[MemoryJS Reference](../../index.md) / [agent](index.md) / LearnTaskInput

# LearnTaskInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/InProcessLearnHandler.ts:45`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/InProcessLearnHandler.ts#L45)

**Usage**

```ts
interface LearnTaskInput
```

Input of a `kind: 'learn'` task handled by createInProcessLearnHandler.

## Import

```ts
import type { LearnTaskInput } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/agent/learning/InProcessLearnHandler.ts#L45`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/InProcessLearnHandler.ts#L45)

<!-- END GENERATED -->
