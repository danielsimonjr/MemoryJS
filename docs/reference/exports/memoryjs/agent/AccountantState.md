[MemoryJS Reference](../../index.md) / [agent](index.md) / AccountantState

# AccountantState

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/LearningAccountant.ts:29`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LearningAccountant.ts#L29)

**Usage**

```ts
interface AccountantState
```

Serializable accountant state, persisted on a leaf-learner run so that rework, signal, stall and phase timing survive a resume. Produced by LearningAccountant.toState.

## Import

```ts
import type { AccountantState } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AccountantState
```

## Public Members

<a id="member-startedat"></a>
- `startedAt: number` — Epoch milliseconds the accounting started.
<a id="member-stallms"></a>
- `stallMs: number` — Stall milliseconds.
<a id="member-rework"></a>
- `rework: number` — Rework count.
<a id="member-solversignals"></a>
- `solverSignals: number` — Solver-side signal count.
<a id="member-learnersignals"></a>
- `learnerSignals: number` — Learner-side signal count.
<a id="member-rounds"></a>
- `rounds: number` — Rounds recorded.
<a id="member-lastdigestbytask"></a>
- `lastDigestByTask: Record<string, string>` — Digest of the knowledge each task was last solved with.
<a id="member-diagnosedfailures"></a>
- `diagnosedFailures: string[]` — Failure ids already diagnosed.
<a id="member-phasestarts"></a>
- `phaseStarts: Partial<Record<LeafPhase, number>>` — Start time of each open phase.
<a id="member-phasems"></a>
- `phaseMs: Record<LeafPhase, number>` — Closed milliseconds per phase.
<a id="member-phasetokens"></a>
- `phaseTokens: Record<LeafPhase, TokenTotals>` — Tokens per phase.

## See Also

[`LearningAccountant`](LearningAccountant.md) · [`LearningAccountantOptions`](LearningAccountantOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LearningAccountant.ts#L29`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/LearningAccountant.ts#L29)

<!-- END GENERATED -->
