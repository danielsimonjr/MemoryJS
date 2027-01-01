[MemoryJS Reference](../../index.md) / [agent](index.md) / SupersedeDecisionResult

# SupersedeDecisionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/DecisionManager.ts:78`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DecisionManager.ts#L78)

**Usage**

```ts
type SupersedeDecisionResult
```

Discriminated return from `supersede()`.

## Import

```ts
import type { SupersedeDecisionResult } from '@danielsimonjr/memoryjs';
```

## Details

- `'illegal-transition'`: target is not in `accepted` state.
- `'not-found'`: either target or replacement is missing.

### TypeScript signatures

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
- Source [`src/agent/DecisionManager.ts#L78`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DecisionManager.ts#L78)

<!-- END GENERATED -->
