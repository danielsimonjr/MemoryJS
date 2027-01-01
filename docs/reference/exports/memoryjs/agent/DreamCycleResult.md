[MemoryJS Reference](../../index.md) / [agent](index.md) / DreamCycleResult

# DreamCycleResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/DreamEngine.ts:124`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DreamEngine.ts#L124)

**Usage**

```ts
interface DreamCycleResult
```

Aggregate result from one complete dream cycle.

## Import

```ts
import type { DreamCycleResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DreamCycleResult
```

## Public Members

<a id="member-cycleid"></a>
- `cycleId: string` — Unique identifier for this cycle.
<a id="member-startedat"></a>
- `startedAt: string` — ISO 8601 start timestamp.
<a id="member-completedat"></a>
- `completedAt: string` — ISO 8601 end timestamp.
<a id="member-durationms"></a>
- `durationMs: number` — Total wall-clock time in milliseconds.
<a id="member-timedout"></a>
- `timedOut: boolean` — Whether the cycle hit the maxDurationMs safety limit.
<a id="member-phases"></a>
- `phases: DreamPhaseResult[]` — Per-phase results in execution order.
<a id="member-observationsanchored"></a>
- `observationsAnchored: number` — Total observations anchored (Phase 1).
<a id="member-entitiesexpired"></a>
- `entitiesExpired: number` — Total entities flagged stale or expired (Phase 2).
<a id="member-observationspruned"></a>
- `observationsPruned: number` — Total observations pruned for low entropy (Phase 3).
<a id="member-memoriesconsolidated"></a>
- `memoriesConsolidated: number` — Total memories consolidated (Phase 4).
<a id="member-entitiesdeduplicated"></a>
- `entitiesDeduplicated: number` — Total entities deduplicated (Phase 5).
<a id="member-summariesadded"></a>
- `summariesAdded: number` — Total summary observations added (Phase 6).
<a id="member-patternspromoted"></a>
- `patternsPromoted: number` — Total patterns promoted to semantic memory (Phase 7).
<a id="member-relationsremoved"></a>
- `relationsRemoved: number` — Total dangling relations removed (Phase 8).

## See Also

[`DreamEngine`](DreamEngine.md) · [`DreamEngineCallbacks`](DreamEngineCallbacks.md) · [`DreamEngineConfig`](DreamEngineConfig.md) · [`DreamPhaseConfig`](DreamPhaseConfig.md) · [`DreamPhaseResult`](DreamPhaseResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DreamEngine.ts#L124`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DreamEngine.ts#L124)

<!-- END GENERATED -->
