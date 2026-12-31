[MemoryJS Reference](../../index.md) / [agent](index.md) / MemoryValidator

# MemoryValidator

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/MemoryValidator.ts:82`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/MemoryValidator.ts#L82)

**Usage**

```ts
new MemoryValidator(contradictionDetector, config)
```

Checks memories for contradictions, temporal order and reliability.

## Import

```ts
import { MemoryValidator } from '@danielsimonjr/memoryjs';
```

## Details

- Contradiction detection delegates to `ContradictionDetector`.

## TypeScript Signatures

```ts
class MemoryValidator
new MemoryValidator(contradictionDetector: ContradictionDetector, config?: MemoryValidatorConfig): MemoryValidator
```

## Public Members

<a id="member-validateconsistency"></a>
- `validateConsistency(newObservation: string, existing: Entity): Promise<MemoryValidationResult>` — Check a new observation against an entity's existing knowledge. Composite: runs the contradiction detector, plus duplicate detection, plus low-confidence flag if the entity itself looks unreliable.
<a id="member-detectcontradictions"></a>
- `detectContradictions(entity: Entity): Promise<MemoryContradiction[]>` — Detect contradictions within an entity's own observation set. Delegates to `ContradictionDetector.detect` against a synthetic "new observations" set (every observation paired against the rest).  Per ROADMAP §3B.1 spec, returns the extended MemoryContradiction shape (with `conflictType` + `severity`) — these are derived heuristically from similarity score because the underlying detector is similarity- only.
<a id="member-repairmemory"></a>
- `repairMemory(entity: Entity, feedback: string): Promise<Entity>` — Apply feedback to repair an entity by appending a corrective observation prefixed with `[repair]`. Returns the repaired entity — does NOT persist. Caller decides via `EntityManager.updateEntity` or supersede semantics.  For full `ConflictResolver`-driven repair against a competing memory, see `repairWithResolver`.
<a id="member-repairwithresolver"></a>
- `repairWithResolver(entity: AgentEntity, competing: AgentEntity, resolver: ConflictResolver, options?: { contradiction?: { similarity?: number; }; detectionMethod?: "similarity" | "negation" | "manual"; strategy?: ConflictStrategy; agents?: Map<string, AgentMetadata>; }): Promise<AgentEntity>` — Repair an entity by delegating to a `ConflictResolver`. Constructs the minimal `ConflictInfo` from a `Contradiction` finding so callers don't have to hand-build it. Closes the loop spec'd in ROADMAP §3B.1 for `repairMemory` integration.
<a id="member-validatetemporalorder"></a>
- `validateTemporalOrder(observations: string[]): MemoryValidationResult` — Validate temporal consistency of observations carrying ISO-8601 timestamps. Looks for either explicit `[T=ISO]` prefixes or `createdAt`-style metadata. Returns `isValid: false` when any adjacent pair is out of order.  Synchronous (no I/O); the spec method is sync.
<a id="member-calculatereliability"></a>
- `calculateReliability(entity: Entity): number` — Reliability score in `[0, 1]`. Composite of: - the entity's own `confidence` field (default 0.5 when absent), - confirmation count (asymptotic — diminishing returns past 5), - inverse decay from creation time (older = slightly less reliable   absent reinforcement; very gentle, doesn't dominate).  Read-only; does not persist anything to the entity.

## See Also

[`MemoryContradiction`](MemoryContradiction.md) · [`MemoryValidationIssue`](MemoryValidationIssue.md) · [`MemoryValidationResult`](MemoryValidationResult.md) · [`MemoryValidatorConfig`](MemoryValidatorConfig.md) · [`MemoryValidatorContradiction`](MemoryValidatorContradiction.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MemoryValidator.ts#L82`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/MemoryValidator.ts#L82)

<!-- END GENERATED -->
