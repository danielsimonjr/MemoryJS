[MemoryJS Reference](../../index.md) / [agent](index.md) / WorldModelManager

# WorldModelManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/world/WorldModelManager.ts:46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/world/WorldModelManager.ts#L46)

**Usage**

```ts
new WorldModelManager(entityManager, causalReasoner, memoryValidator, options?)
```

Gives a world-state view over existing services.

## Import

```ts
import { WorldModelManager } from '@danielsimonjr/memoryjs';
```

## Details

- Takes snapshots of the graph, compares snapshots, and passes fact validation and outcome prediction to `MemoryValidator` and `CausalReasoner` when present.

### TypeScript signatures

```ts
class WorldModelManager
new WorldModelManager(entityManager: EntityManager, causalReasoner: CausalReasoner | undefined, memoryValidator: MemoryValidator | undefined, options?: WorldModelManagerOptions): WorldModelManager
```

## Public Members

<a id="member-getcurrentstate"></a>
- `getCurrentState(): Promise<WorldStateSnapshot>` — Build a fresh snapshot from the live graph. Loads ALL entities (capped at `maxSnapshotSize`) and reduces each to a `WorldStateEntity`. Pure reads; safe to call concurrently. For graphs larger than the cap, entities are sorted by `importance` descending and truncated — high-importance entities preferred.
<a id="member-validatefact"></a>
- `validateFact(observation: string, entityName: string): Promise<MemoryValidationResult | null>` — Validate a candidate observation against the named entity's current state. Delegates to `MemoryValidator.validateConsistency` when one was wired at construction; returns a deferred result with a `null` `issues` array when no validator is available — callers should treat `valid: undefined` as "not checked" rather than "passed".
<a id="member-predictoutcome"></a>
- `predictOutcome(actionEntity: string, candidateEffects: string[]): Promise<CausalChain[]>` — Predict downstream effects of an action by walking the causal subgraph from `actionEntity` to each candidate effect. Returns empty when no causal reasoner was wired or no chain reaches any candidate.
<a id="member-detectstatechange"></a>
- `detectStateChange(before: WorldStateSnapshot, after: WorldStateSnapshot): WorldStateChange` — Pure: diff two snapshots. Direct passthrough to `WorldStateSnapshot.diffTo` — exposed here so callers can use the world-model facade for both snapshotting and change detection.

## See Also

[`WorldModelManagerOptions`](WorldModelManagerOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/world/WorldModelManager.ts#L46`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/world/WorldModelManager.ts#L46)

<!-- END GENERATED -->
