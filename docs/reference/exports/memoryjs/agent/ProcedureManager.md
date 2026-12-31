[MemoryJS Reference](../../index.md) / [agent](index.md) / ProcedureManager

# ProcedureManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/procedural/ProcedureManager.ts:67`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/ProcedureManager.ts#L67)

**Usage**

```ts
new ProcedureManager(entityManager, relationManager, config?)
```

Adds, loads, matches and refines stored procedures.

## Import

```ts
import { ProcedureManager } from '@danielsimonjr/memoryjs';
```

## Details

- Uses `ProcedureStore` for persistence. Gives callers a `StepSequencer` to walk the steps of one procedure.

### TypeScript signatures

```ts
class ProcedureManager
new ProcedureManager(entityManager: EntityManager, relationManager: RelationManager, config?: ProcedureManagerConfig): ProcedureManager
```

## Public Members

<a id="member-addprocedure"></a>
- `addProcedure(input: Partial<Procedure>): Promise<Procedure>` — Persist a procedure (upsert). Auto-generates `id` (and falls back to it for `name`) when caller omits them. When a procedure with the same id exists, the new procedure replaces it (description, triggers, scalars and all steps), so the stored procedure equals the returned one.
<a id="member-deleteprocedure"></a>
- `deleteProcedure(id: string): Promise<boolean>` — Delete a procedure with its steps, name companion and their relations. Use it instead of `EntityManager.deleteEntities([id])`, which leaves the step and name entities behind. Returns false when no procedure has this id.
<a id="member-getprocedure"></a>
- `getProcedure(id: string): Promise<Procedure | undefined>` — Load by id, or undefined.
<a id="member-getstep"></a>
- `getStep(procedureId: string, stepOrder: number): Promise<ProcedureStep | null>` — Stateless lookup of a specific step by 1-indexed `stepOrder`. Returns null when the procedure has no such step.
<a id="member-getnextstep"></a>
- `getNextStep(procedureId: string, currentOrder: number): Promise<ProcedureStep | null>` — Look up the step that follows `currentOrder`. Returns null when at the end of the procedure or the procedure does not exist.
<a id="member-opensequencer"></a>
- `openSequencer(procedureId: string): Promise<StepSequencer | null>` — Open a fresh `StepSequencer` for the named procedure. Returns null when the procedure doesn't exist. Multiple sequencers per procedure are independent — no shared cursor state.
<a id="member-invoke"></a>
- `invoke(procedureId: string): Promise<InvocationResult>` — Resolve a procedure id to an `InvocationResult` that callers can execute. Used by `ProspectiveMemoryManager` when a prospective intention fires with `action: 'invoke'` — the wired `procedureInvoker` throws on `found: false` and surfaces the error via `FiredEvent.invocationError`. Does NOT execute steps — the library is action-agnostic. The caller drives iteration via the returned `openSequencer()` factory.
<a id="member-matchprocedure"></a>
- `matchProcedure(contextDescription: string, candidates: Procedure[], threshold?: number): Promise<ProcedureMatch[]>` — Token-overlap match: scores each procedure by Jaccard-like overlap between the lowercased context tokens and the union of (`name`, `triggers`). Returns matches in score order, descending. `threshold` filters out matches below the cutoff (default 0.0 — return all).
<a id="member-refineprocedure"></a>
- `refineProcedure(procedureId: string, feedback: ProcedureFeedback): Promise<Procedure>` — Apply caller feedback: increment `executionCount` and update `successRate` via EWMA. Persists the updated procedure. Returns the updated record. Throws if procedure does not exist.

## See Also

[`ProcedureManagerConfig`](ProcedureManagerConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/ProcedureManager.ts#L67`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/ProcedureManager.ts#L67)

<!-- END GENERATED -->
