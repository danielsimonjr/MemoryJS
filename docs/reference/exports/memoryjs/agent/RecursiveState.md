[MemoryJS Reference](../../index.md) / [agent](index.md) / RecursiveState

# RecursiveState

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/RecursiveLearnerState.ts:135`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RecursiveLearnerState.ts#L135)

**Usage**

```ts
interface RecursiveState
```

Persisted run record of a recursive learner.

## Import

```ts
import type { RecursiveState } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RecursiveState
```

## Public Members

<a id="member-schema"></a>
- `schema: 2` — Format version (2 for the recursive learner).
<a id="member-kind"></a>
- `kind: "recursive"` — Discriminator.
<a id="member-staterev"></a>
- `stateRev: number` — Compare-and-swap counter (see saveRecursive).
<a id="member-traceid"></a>
- `traceId: string` — Trace id of this run.
<a id="member-parenttraceid"></a>
- `parentTraceId?: string` — Parent trace id, when nested.
<a id="member-sessionid"></a>
- `sessionId?: string` — Optional session id (recorded only).
<a id="member-depth"></a>
- `depth: number` — Depth of this run (root is 0).
<a id="member-round"></a>
- `round: number` — Current round, 0-based.
<a id="member-phase"></a>
- `phase: RecursivePhase` — Current phase.
<a id="member-taskids"></a>
- `taskIds: string[]` — Task ids of the whole run, in order.
<a id="member-subsets"></a>
- `subsets: SubsetRecord[]` — Subsets of the current round.
<a id="member-childtraceids"></a>
- `childTraceIds: string[]` — Child trace ids of the current round, parallel to `subsets`.
<a id="member-completedchildids"></a>
- `completedChildIds: string[]` — Children that completed (succeeded or failed) in the current round.
<a id="member-children"></a>
- `children: Record<string, ChildSummary>` — Outcome per completed child.
<a id="member-basesnapshotid"></a>
- `baseSnapshotId: string` — Snapshot id the round started from (the OCC base of the merge).
<a id="member-snapshotid"></a>
- `snapshotId: string` — Snapshot id of the knowledge after the latest applied merge.
<a id="member-mergedrevisionid"></a>
- `mergedRevisionId?: string` — Id of the revision applied by the latest merge, if any.
<a id="member-lastmerge"></a>
- `lastMerge?: MergeRecord` — Outcome of the latest merge.
<a id="member-keyinsights"></a>
- `keyInsights: string[]` — Insights of the latest reflection, passed to the next split.
<a id="member-baseline"></a>
- `baseline: Record<string, boolean>` — Pass per task at the start of the first round.
<a id="member-current"></a>
- `current: Record<string, boolean>` — Pass per task after the latest completed child that covered it.
<a id="member-criteria"></a>
- `criteria?: { baseline: CriteriaMap; current: CriteriaMap; }` — Judged criteria behind `baseline` and `current` (absent in runs persisted before it existed).
<a id="member-options"></a>
- `options: RecursiveOptions` — Options captured at start.
<a id="member-accounting"></a>
- `accounting: AccountantState` — Accountant state (rounds, token spend, phase timing).
<a id="member-startedatms"></a>
- `startedAtMs: number` — Epoch milliseconds at start (wall-clock budget).
<a id="member-stop"></a>
- `stop?: LearnStopReason` — Stop reason, once done.
<a id="member-evidence"></a>
- `evidence?: SplitEvidence` — Evidence from the children for the next split.
<a id="member-laststrategy"></a>
- `lastStrategy?: string` — Concrete strategy (or `leaf`) the latest plan used.

## See Also

[`RecursivePhase`](RecursivePhase.md) · [`SubsetRecord`](SubsetRecord.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RecursiveLearnerState.ts#L135`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RecursiveLearnerState.ts#L135)

<!-- END GENERATED -->
