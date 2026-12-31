[MemoryJS Reference](../../index.md) / [agent](index.md) / LearningAccountant

# LearningAccountant

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/learning/LearningAccountant.ts:71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LearningAccountant.ts#L71)

**Usage**

```ts
new LearningAccountant(options?)
```

Counts learning waste and signal, and enforces budgets.

## Import

```ts
import { LearningAccountant } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class LearningAccountant
new LearningAccountant(options?: LearningAccountantOptions): LearningAccountant
```

## Public Members

<a id="member-static-fromstate"></a>
- `static fromState(state: AccountantState, options?: LearningAccountantOptions): LearningAccountant` — Rebuild an accountant from persisted state.
<a id="member-tostate"></a>
- `toState(): AccountantState` — Serializable copy of every counter, for persistence.
<a id="member-recordstall"></a>
- `recordStall(queuedMs: number): void` — Add queue time reported by the concurrency limiter (`stats.queuedMs`).
<a id="member-recordsolve"></a>
- `recordSolve(taskId: string, kDigest: string, tokens?: TokenTotals): void` — Record a solve. Rework is counted only when the same task was last solved with the same digest. Tokens, when given, are added to the `solve` phase.
<a id="member-recorddiagnosis"></a>
- `recordDiagnosis(failureId: string): void` — Record a diagnosis. Diagnosing the same failure id again counts as rework.
<a id="member-recordsolversignal"></a>
- `recordSolverSignal(n: number): void` — Add solver-side signal (feedback and trace excerpts consumed).
<a id="member-recordlearnersignal"></a>
- `recordLearnerSignal(n: number): void` — Add learner-side signal (validation verdicts, source checks and child traces consumed).
<a id="member-recordround"></a>
- `recordRound(): void` — Count one learning round.
<a id="member-startphase"></a>
- `startPhase(phase: LeafPhase): void` — Start timing a phase. Starting an already open phase restarts its clock.
<a id="member-isphaseopen"></a>
- `isPhaseOpen(phase: LeafPhase): boolean` — Whether a phase is open (started and not yet ended).
<a id="member-endphase"></a>
- `endPhase(phase: LeafPhase): void` — Close a phase and add its elapsed time to the phase total.
<a id="member-addtokens"></a>
- `addTokens(phase: LeafPhase, input: number, output: number): void` — Add token usage to a phase.
<a id="member-exceeded"></a>
- `exceeded(budget: LearningBudget): LearnStopReason | null` — Check the budget against what has been consumed so far. Checks rounds, then tokens, then wall-clock time, and returns the first limit reached.
<a id="member-report"></a>
- `report(): LearningReport` — Snapshot of all counters. Phases still open are not included in their timing.

## Examples

**In[1]:=**
```ts
const acct = new LearningAccountant();
acct.recordSolve('task-1', digestA);
acct.recordSolve('task-1', digestA); // rework: digest unchanged
const stop = acct.exceeded(budget);  // LearnStopReason | null
```
*Not executed during generation.*

## See Also

[`AccountantState`](AccountantState.md) · [`LearningAccountantOptions`](LearningAccountantOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LearningAccountant.ts#L71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LearningAccountant.ts#L71)

<!-- END GENERATED -->
