[MemoryJS Reference](../../index.md) / [agent](index.md) / RejectDecisionResult

# RejectDecisionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/DecisionManager.ts:65`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DecisionManager.ts#L65)

**Usage**

```ts
type RejectDecisionResult
```

Discriminated return from `reject()`.

## Import

```ts
import type { RejectDecisionResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type RejectDecisionResult =
  | 'rejected'
  | 'already-rejected'
  | 'not-found'
  | 'illegal-transition'
  | 'conflict'
  | 'vanished-mid-update';
```

## See Also

[`AcceptDecisionResult`](AcceptDecisionResult.md) · [`DecisionEntityOptions`](DecisionEntityOptions.md) · [`DecisionInput`](DecisionInput.md) · [`DecisionManager`](DecisionManager.md) · [`ListDecisionsOptions`](ListDecisionsOptions.md) · [`SupersedeDecisionResult`](SupersedeDecisionResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DecisionManager.ts#L65`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DecisionManager.ts#L65)

<!-- END GENERATED -->
