[MemoryJS Reference](../../index.md) / [core](index.md) / ObservationManager

# ObservationManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/ObservationManager.ts:72`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/ObservationManager.ts#L72)

**Usage**

```ts
new ObservationManager(storage, governanceHooks)
```

Manages observation operations for entities in the knowledge graph.

## Import

```ts
import { ObservationManager } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class ObservationManager
new ObservationManager(storage: GraphStorage, governanceHooks?: GovernanceHooks): ObservationManager
```

## Public Members

<a id="member-setcolumnstore"></a>
- `setColumnStore(store: IColumnStore<ObservationColumn> | null): void` — Attach an `IColumnStore` for shadow-mirroring observation writes. Pass `null` to detach. Called by `ManagerContext` when `MEMORY_OBSERVATIONS_COLUMNAR=true`.  **Event subscription (Phase 8 review #2+#3):** when a store is attached, this method also subscribes to the storage's `entity:created` / `entity:updated` / `entity:deleted` events. That catches observation writes that bypass `addObservations` / `deleteObservations` (e.g. `EntityManager.createEntities` with non-empty observations, `updateEntity` with `observations` in the patch, the v1.8.0 supersede branch, bulk imports). Without this fan-out, the column store would silently lag those paths and `getObservationsFor` would return stale data.
<a id="member-hascolumnstore"></a>
- `hasColumnStore(): boolean` — Whether a column store is currently attached. Used by tests + diagnostic reporting.
<a id="member-getobservationsfor"></a>
- `getObservationsFor(name: string): Promise<string[]>` — Read the observations for `name`, preferring the column store when one is attached. Falls back to the inline `entity.observations` field if the column store has no entry (pre-migration data) or no store is attached. Returns `[]` for an unknown entity rather than throwing — matches the "missing observations are empty" intuition used elsewhere in the codebase.  Phase 8 task 66.
<a id="member-drainshadowwrites"></a>
- `drainShadowWrites(): Promise<void>` — Resolve once every shadow column-store write started so far has settled.  Exists because the mirror is fire-and-forget: `void this.shadowWriteColumn(...)` inside a sync event listener discards the promise, so previously NOTHING could observe completion. Two consequences, one visible and one not:    - `ManagerContext.close()` could not wait for in-flight mirror writes, so a     process that recorded an observation and exited promptly could lose the     sidecar update with nothing reported. That is a durability bug, not a test     concern.   - tests had to poll for the sidecar with a timeout, which failed intermittently     under full-suite load. Raising the timeout would have hidden the bug above.  Never rejects: shadow writes already log and swallow their own errors, and a single bad mirror write must not take down an otherwise healthy shutdown. Drains writes queued by BOTH paths — per-entity `entity:created` and the bulk `graph:saved` resync — because a drain that covered only one would lie for bulk loads, which is worse than not having it.
<a id="member-setcontradictiondetector"></a>
- `setContradictionDetector(detector: ContradictionDetector, entityManager: EntityManager): void` — Enable contradiction detection on addObservations. When a new observation is detected as contradicting an existing one, a new entity version is created instead of appending.
<a id="member-setautolinker"></a>
- `setAutoLinker(autoLinker: AutoLinker): void` — Set the AutoLinker for optional automatic mention detection.
<a id="member-setmemoryvalidator"></a>
- `setMemoryValidator(validatorOrProvider: MemoryValidator | (() => MemoryValidator)): void` — Wire a `MemoryValidator` provider for the optional pre-storage validation hook (Phase δ.1, T31). The argument is a thunk so the validator can be lazy-constructed only when actually needed — `ManagerContext` wires this unconditionally at construction time so runtime toggling of `MEMORY_VALIDATE_ON_STORE` works in both directions, but the validator object itself isn't built until the first observation is added with the flag on.  Behaviour when flag is on: - `duplicate-observation` → blocking; observation skipped with a   `console.warn`. - `semantic-contradiction` → ADVISORY; if a `ContradictionDetector`   is also wired (the v1.8.0 supersede branch), that branch handles   the case downstream and creates a proper version chain. Filtering   it here would silently disable supersede semantics. - `low-confidence` → ADVISORY only.  Default off — preserves backwards-compat for existing callers.  Overload: accepts either a validator instance (eager) or a thunk (lazy). Pass the instance for tests where a stub is convenient; pass the thunk for production wiring through `ManagerContext`.
<a id="member-addobservations"></a>
- `addObservations(observations: { entityName: string; contents: string[]; }[], dedup?: DeduplicationOptions, options?: { autoLink?: boolean; autoLinkOptions?: AutoLinkOptions; }): Promise<{ entityName: string; addedObservations: string[]; superseded?: boolean; autoLinkResults?: AutoLinkResult[]; }[]>` — Add observations to multiple entities in a single batch operation.  This method performs the following operations: - Adds new observations to specified entities - Filters out exact duplicate observations (already present) - Optionally performs fuzzy deduplication against existing observations - Updates lastModified timestamp only if new observations were added - ATOMIC: All updates are saved in a single operation
<a id="member-deleteobservations"></a>
- `deleteObservations(deletions: { entityName: string; observations: string[]; }[]): Promise<void>` — Delete observations from multiple entities in a single batch operation.  This method performs the following operations: - Removes specified observations from entities - Updates lastModified timestamp only if observations were deleted - Silently ignores entities that don't exist (no error thrown) - ATOMIC: All deletions are saved in a single operation
<a id="member-invalidateobservation"></a>
- `invalidateObservation(entityName: string, content: string, ended?: string): Promise<void>` — Mark a specific observation as no longer valid by setting its `validUntil`. Creates the parallel `observationMeta[]` entry if absent (preserves backwards-compat for entities that don't use the bitemporal axis). Idempotent: a second call updates the existing `validUntil`.
<a id="member-observationsasof"></a>
- `observationsAsOf(entityName: string, asOf: string): Promise<string[]>` — Return observations valid at a given point in time. An observation with no meta entry is treated as unbounded (always valid). With a meta entry, validity rules mirror `EntityManager.entityAsOf`: - `validFrom` undefined OR `validFrom` <= asOf - `validUntil` undefined OR `validUntil` >= asOf

## See Also

[`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md) · [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md) · [`DeltaCapableStorage`](DeltaCapableStorage.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/ObservationManager.ts#L72`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/ObservationManager.ts#L72)

<!-- END GENERATED -->
