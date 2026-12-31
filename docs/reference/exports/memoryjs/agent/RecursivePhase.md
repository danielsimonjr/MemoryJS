[MemoryJS Reference](../../index.md) / [agent](index.md) / RecursivePhase

# RecursivePhase

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/learning/RecursiveLearnerState.ts:40`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RecursiveLearnerState.ts#L40)

**Usage**

```ts
type RecursivePhase
```

Phases of the recursive state machine. `merge` is persisted while a merge runs.

## Import

```ts
import type { RecursivePhase } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type RecursivePhase = 'plan' | 'children' | 'merge' | 'reflect' | 'done';
```

## See Also

[`RecursiveState`](RecursiveState.md) · [`SubsetRecord`](SubsetRecord.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RecursiveLearnerState.ts#L40`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RecursiveLearnerState.ts#L40)

<!-- END GENERATED -->
