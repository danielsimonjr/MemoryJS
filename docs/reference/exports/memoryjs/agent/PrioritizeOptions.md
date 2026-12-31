[MemoryJS Reference](../../index.md) / [agent](index.md) / PrioritizeOptions

# PrioritizeOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ContextWindowManager.ts:125`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ContextWindowManager.ts#L125)

**Usage**

```ts
interface PrioritizeOptions
```

Options for {@link ContextWindowManager.prioritize}.

## Import

```ts
import type { PrioritizeOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface PrioritizeOptions
```

## Public Members

<a id="member-maxslots"></a>
- `maxSlots?: number` — Maximum number of selected entities, must-include entities included. Unset = no cap.
<a id="member-preserveorder"></a>
- `preserveOrder?: boolean` — Keep the input order of optional entities instead of the efficiency order.
<a id="member-tokenestimator"></a>
- `tokenEstimator?: (entity: AgentEntity) => number` — Token estimator used for each candidate. Defaults to `estimateTokens`. Callers that estimate the same entity more than once can pass a memoised function; it is per-call and never cached at class level.

## See Also

[`ContextWindowManager`](ContextWindowManager.md) · [`SpilloverResult`](SpilloverResult.md) · [`WakeUpOptions`](WakeUpOptions.md) · [`WakeUpResult`](WakeUpResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ContextWindowManager.ts#L125`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ContextWindowManager.ts#L125)

<!-- END GENERATED -->
