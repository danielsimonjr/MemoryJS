[MemoryJS Reference](../../index.md) / [agent](index.md) / SubsetRecord

# SubsetRecord

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/RecursiveLearnerState.ts:43`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RecursiveLearnerState.ts#L43)

**Usage**

```ts
interface SubsetRecord
```

One subset of a round's split, as stored in the state.

## Import

```ts
import type { SubsetRecord } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SubsetRecord
```

## Public Members

<a id="member-label"></a>
- `label: string` — Subset label, unique within the round.
<a id="member-taskids"></a>
- `taskIds: string[]` — Task ids of the subset.
<a id="member-rationale"></a>
- `rationale: string` — Why the tasks were grouped.
<a id="member-forceleaf"></a>
- `forceLeaf?: boolean` — Run the child as a leaf regardless of size (every strategy gave one subset, spec §3.7 S2).

## See Also

[`RecursivePhase`](RecursivePhase.md) · [`RecursiveState`](RecursiveState.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RecursiveLearnerState.ts#L43`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RecursiveLearnerState.ts#L43)

<!-- END GENERATED -->
