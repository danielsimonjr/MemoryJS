[MemoryJS Reference](../../index.md) / [agent](index.md) / SupersedeDecisionResult

# SupersedeDecisionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/DecisionManager.ts:78`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DecisionManager.ts#L78)

**Usage**

```ts
type SupersedeDecisionResult
```

Discriminated return from `supersede()`. - `'illegal-transition'`: target is not in `accepted` state. - `'not-found'`: either target or replacement is missing.

## Import

```ts
import type { SupersedeDecisionResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type SupersedeDecisionResult =
  | 'superseded'
  | 'not-found'
  | 'illegal-transition'
  | 'conflict'
  | 'vanished-mid-update';
```

## See Also

[`AcceptDecisionResult`](AcceptDecisionResult.md) · [`DecisionEntityOptions`](DecisionEntityOptions.md) · [`DecisionInput`](DecisionInput.md) · [`DecisionManager`](DecisionManager.md) · [`ListDecisionsOptions`](ListDecisionsOptions.md) · [`RejectDecisionResult`](RejectDecisionResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DecisionManager.ts#L78`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DecisionManager.ts#L78)

<!-- END GENERATED -->
