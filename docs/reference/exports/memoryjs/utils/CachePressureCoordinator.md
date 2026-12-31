[MemoryJS Reference](../../index.md) / [utils](index.md) / CachePressureCoordinator

# CachePressureCoordinator

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/CachePressureCoordinator.ts:62`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/CachePressureCoordinator.ts#L62)

**Usage**

```ts
new CachePressureCoordinator(options?)
```

Coordinates eviction across registered caches when the global entry budget is exceeded.

## Import

```ts
import { CachePressureCoordinator } from '@danielsimonjr/memoryjs';
```

## Details

- Sizing comes from `MEMORY_CACHE_BUDGET_ENTRIES` (default: not set → disabled). When enabled and the total entries across registered caches exceeds the budget, `evictIfOverBudget()` shrinks each cache proportionally to its current share so a single hot cache doesn't crowd others out. Caches with proportional targets that round to zero get a configurable floor (`minRetentionEntries`, default 16) so a small minority cache is not starved entirely.

### TypeScript signatures

```ts
class CachePressureCoordinator
new CachePressureCoordinator(options?: { minRetentionEntries?: number; }): CachePressureCoordinator
```

## Public Members

<a id="member-enabled"></a>
- `readonly enabled: boolean` — *Unverified: no doc comment*
<a id="member-register"></a>
- `register(cache: PressureAwareCache): void` — Register a cache. Re-registering the same `name` replaces the previous entry — useful in tests where caches are recreated. No-op when the coordinator is disabled.
<a id="member-unregister"></a>
- `unregister(name: string): void` — Drop a registered cache.
<a id="member-totalentries"></a>
- `totalEntries(): number` — Sum of `currentEntries()` across registered caches. Cheap — used as the trigger for proportional eviction.
<a id="member-evictifoverbudget"></a>
- `evictIfOverBudget(): number` — If the total exceeds the budget, ask each cache to shrink to its proportional share of the budget (with a floor). Returns the number of caches actually asked to evict (i.e. that had any entries).
<a id="member-snapshot"></a>
- `snapshot(): CachePressureSnapshot` — Diagnostic snapshot.

## See Also

[`CachePressureSnapshot`](CachePressureSnapshot.md) · [`PressureAwareCache`](PressureAwareCache.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/CachePressureCoordinator.ts#L62`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/CachePressureCoordinator.ts#L62)

<!-- END GENERATED -->
