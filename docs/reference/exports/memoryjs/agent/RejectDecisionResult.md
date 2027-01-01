[MemoryJS Reference](../../index.md) / [agent](index.md) / RejectDecisionResult

# RejectDecisionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/DecisionManager.ts:65`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DecisionManager.ts#L65)

**Usage**

```ts
type RejectDecisionResult
```

Discriminated return from `reject()`.

## Import

```ts
import type { RejectDecisionResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/agent/DecisionManager.ts#L65`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DecisionManager.ts#L65)

<!-- END GENERATED -->
