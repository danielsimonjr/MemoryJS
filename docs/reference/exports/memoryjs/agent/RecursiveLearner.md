[MemoryJS Reference](../../index.md) / [agent](index.md) / RecursiveLearner

# RecursiveLearner

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/learning/RecursiveLearner.ts:141`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RecursiveLearner.ts#L141)

**Usage**

```ts
new RecursiveLearner(opts)
```

Resumable recursive learner. Each public call loads the run from its trace, advances it, and saves it under a per-trace lock, so calls for one run never interleave in this process. Across processes, the `stateRev` compare-and-swap rejects a stale driver.

## Import

```ts
import { RecursiveLearner } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class RecursiveLearner
new RecursiveLearner(opts: RecursiveLearnerOptions): RecursiveLearner
```

## Public Members

<a id="member-start"></a>
- `start(opts: RecursiveStartOptions): Promise<RecursiveState>` — Create a run: a trace, its task records and a state in the `plan` phase.
<a id="member-state"></a>
- `state(traceId: string): Promise<RecursiveState>` — Current persisted state of a run (a copy).
<a id="member-plan"></a>
- `plan(traceId: string): Promise<{ subsets: SubsetRecord[]; childTraceIds: string[]; }>` — Split the round's tasks and create one child per subset. Idempotent once the children exist: a call in the `children` phase returns the same subsets and children.
<a id="member-childdriver"></a>
- `childDriver(childTraceId: string): Promise<LeafLearner | RecursiveLearner>` — Driver for one child (a leaf or nested recursive learner over its overlay).
<a id="member-submitchild"></a>
- `submitChild(traceId: string, childTraceId: string, failure?: string): Promise<RecursiveState>` — Mark a child complete and record its outcome. Idempotent for a child already complete.
<a id="member-merge"></a>
- `merge(traceId: string, deps?: MergeDeps): Promise<MergeOutcome>` — Merge the children's revisions, validate the merge on a stratified sample, and apply it with OCC on the round base when it is accepted. Requires every child to be complete. A round with no revision skips validation (verdict `none`).
<a id="member-reflect"></a>
- `reflect(traceId: string): Promise<ReflectDecision>` — Reflect on the round (one reflection), then stop or start the next round. Stops on `all-pass`, `no-progress` (no child improved, or the merge was not applied) or a spent budget.
<a id="member-result"></a>
- `result(traceId: string): Promise<LearnResult>` — Result of a run (`stoppedBecause` is `aborted` while it has none).
<a id="member-abort"></a>
- `abort(traceId: string, reason?: LearnStopReason): Promise<RecursiveState>` — Stop a run (a finished run is unchanged). Children's unmerged results are discarded: `current` returns to each completed child's `beforePass`.
<a id="member-learn"></a>
- `learn(opts: RecursiveStartOptions, deps: LearningDeps): Promise<LearnResult>` — In-process loop: plan, children, merge, reflect, until done.
<a id="member-drive"></a>
- `drive(traceId: string, deps: LearningDeps): Promise<LearnResult>` — Advance a run to completion in this process (the loop behind learn; also used for nested children).

## Examples

**In[1]:=**
```ts
const learner = new RecursiveLearner({ repository, traces, storage, entityManager, diagnoser, editor, reflector });
const result = await learner.learn({ taskIds, tasks, budget: { maxRounds: 3 }, maxDepth: 2 }, { solver, judge });
```
*Not executed during generation.*

## See Also

[`MergeDeps`](MergeDeps.md) · [`MergeOutcome`](MergeOutcome.md) · [`RecursiveLearnerOptions`](RecursiveLearnerOptions.md) · [`RecursiveStartOptions`](RecursiveStartOptions.md) · [`ReflectDecision`](ReflectDecision.md) · [`SplitFn`](SplitFn.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RecursiveLearner.ts#L141`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/RecursiveLearner.ts#L141)

<!-- END GENERATED -->
