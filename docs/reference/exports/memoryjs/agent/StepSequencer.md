[MemoryJS Reference](../../index.md) / [agent](index.md) / StepSequencer

# StepSequencer

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/procedural/StepSequencer.ts:20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/StepSequencer.ts#L20)

**Usage**

```ts
new StepSequencer(procedure)
```

Tracks the position in the steps of one procedure.

## Import

```ts
import { StepSequencer } from '@danielsimonjr/memoryjs';
```

## Details

- Moves to a fallback chain when the executor reports a step failure. The sequencer does no I/O.

### TypeScript signatures

```ts
class StepSequencer
new StepSequencer(procedure: Procedure): StepSequencer
```

## Public Members

<a id="member-steps"></a>
- `steps: readonly ProcedureStep[]` — Steps in 1-indexed order. Read-only.
<a id="member-cursorindex"></a>
- `cursorIndex: number` — Index of the next step to execute (0-based). Public for tests.
<a id="member-iscomplete"></a>
- `isComplete(): boolean` — Whether all main-track steps have been consumed. Fallbacks may still run.
<a id="member-current"></a>
- `current(): ProcedureStep | null` — Return the step about to execute, or null if exhausted.
<a id="member-next"></a>
- `next(): ProcedureStep | null` — Advance the cursor and return the new current step (or null when complete). Clears any active fallback — fallbacks are single-step by design; deeper branching needs a nested fallback in the step's `fallback.fallback`.
<a id="member-branchtofallback"></a>
- `branchToFallback(): void` — Switch to the current step's `fallback` chain. The next `current()` call will return the fallback's first step. Throws if the current step has no fallback (caller should test before invoking).
<a id="member-reset"></a>
- `reset(): void` — Reset the cursor and clear any fallback — start over.

## See Also

[`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md) · [`AccountantState`](AccountantState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/StepSequencer.ts#L20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/StepSequencer.ts#L20)

<!-- END GENERATED -->
