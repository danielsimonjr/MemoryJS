[MemoryJS Reference](../../index.md) / [agent](index.md) / AcceptDecisionResult

# AcceptDecisionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/DecisionManager.ts:56`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DecisionManager.ts#L56)

**Usage**

```ts
type AcceptDecisionResult
```

Discriminated return from `accept()`. Mirrors `MarkResolvedResult` shape across agent-memory managers.

## Import

```ts
import type { AcceptDecisionResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type AcceptDecisionResult =
  | 'accepted'
  | 'already-accepted'
  | 'not-found'
  | 'illegal-transition'
  | 'conflict'
  | 'vanished-mid-update';
```

## See Also

[`DecisionEntityOptions`](DecisionEntityOptions.md) · [`DecisionInput`](DecisionInput.md) · [`DecisionManager`](DecisionManager.md) · [`ListDecisionsOptions`](ListDecisionsOptions.md) · [`RejectDecisionResult`](RejectDecisionResult.md) · [`SupersedeDecisionResult`](SupersedeDecisionResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DecisionManager.ts#L56`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DecisionManager.ts#L56)

<!-- END GENERATED -->
