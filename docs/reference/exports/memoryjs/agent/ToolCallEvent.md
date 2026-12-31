[MemoryJS Reference](../../index.md) / [agent](index.md) / ToolCallEvent

# ToolCallEvent

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/ToolCallObserver.ts:28`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ToolCallObserver.ts#L28)

**Usage**

```ts
type ToolCallEvent
```

Names of the events that `ToolCallObserver.events` emits.

## Import

```ts
import type { ToolCallEvent } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type ToolCallEvent =
  | 'toolCall:start'
  | 'toolCall:complete'
  | 'toolCall:error'
  | 'toolCall:partial';
```

## See Also

[`ToolCallObserver`](ToolCallObserver.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ToolCallObserver.ts#L28`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ToolCallObserver.ts#L28)

<!-- END GENERATED -->
