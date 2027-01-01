[MemoryJS Reference](../../index.md) / [agent](index.md) / LeafLearner

# LeafLearner

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/learning/LeafLearner.ts:74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LeafLearner.ts#L74)

**Usage**

```ts
new LeafLearner(opts)
```

Resumable leaf learner. Each public call loads the run from its trace, advances it, and saves it, so a reopened storage continues where it stopped.

## Import

```ts
import { LeafLearner } from '@danielsimonjr/memoryjs';
```

## Details

- Single-driver semantics: one run is meant to be driven by one caller at a time. Every save is a compare-and-swap on the run's `stateRev`; when two learners step the same trace, the slower save fails with `LeafLearner: stale state (expected rev N)` and nothing it computed is stored, so the caller reloads (`state` / `next`) and retries. No submit is silently lost.
- A round that accepts no edit stops the run with `no-progress`; the learner does not retry it. Solver answers are not persisted whole: see `LeafLearnerStore` for the size bound.

### TypeScript signatures

```ts
class LeafLearner
new LeafLearner(opts: LeafLearnerOptions): LeafLearner
```

## Public Members

<a id="member-start"></a>
- `start(opts: LeafStartOptions): Promise<LeafState>` — Create a run: a trace, its one-time task records, the round-0 snapshot, and a state in the `solve` phase.
<a id="member-state"></a>
- `state(traceId: string): Promise<LeafState>` — Current persisted state of a run.
<a id="member-report"></a>
- `report(traceId: string): Promise<LearningReport>` — Learning report (spec RS-23) of a run: rework, signal, stalls, tokens and phase timing.
<a id="member-next"></a>
- `next(traceId: string, opts?: { signal?: AbortSignal; }): Promise<StepRequest>` — Advance the run until external work is needed or the run stops. Apply conflicts, rejected ops and publish failures are recorded on the trace, never thrown. An abort of `opts.signal` (also during diagnose or edit) stops the run with `aborted`.
<a id="member-submit"></a>
- `submit(traceId: string, kind: 'solve', payload: Record<string, SolveResult | null>): Promise<LeafState>` — Store the results of a `solve` or `judge` request and advance the phase when every pending task has a result. A `null` result means the call failed, and that task fails. Judged answers are dropped from the persisted run.
- `submit(traceId: string, kind: 'judge', payload: Record<string, CriterionResult[] | null>): Promise<LeafState>` — *Overload*
<a id="member-abort"></a>
- `abort(traceId: string): Promise<LeafState>` — Stop a run with reason `aborted`. A finished run is returned unchanged.
<a id="member-learn"></a>
- `learn(opts: LeafStartOptions, deps: LearningDeps): Promise<LearnResult>` — In-process loop: answers each `solve` and `judge` request with the injected solver and judge, through the concurrency limiter, until the run is done.

## Examples

**In[1]:=**
```ts
const learner = new LeafLearner({ repository, traces, diagnoser, editor });
const result = await learner.learn({ taskIds, budget, tasks }, { solver, judge });
```
*Not executed during generation.*

## See Also

[`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md) · [`AccountantState`](AccountantState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LeafLearner.ts#L74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LeafLearner.ts#L74)

<!-- END GENERATED -->
