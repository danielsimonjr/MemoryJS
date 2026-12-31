[MemoryJS Reference](../../index.md) / [utils](index.md) / DiagnosticsReport

# DiagnosticsReport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/Diagnostics.ts:54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/Diagnostics.ts#L54)

**Usage**

```ts
interface DiagnosticsReport
```

A diagnostics snapshot: index health, entity counts and optional tier statistics.

## Import

```ts
import type { DiagnosticsReport } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DiagnosticsReport
```

## Public Members

<a id="member-generatedat"></a>
- `generatedAt: string` — *Unverified: no doc comment*
<a id="member-indexhealth"></a>
- `indexHealth: IndexHealthReport` — *Unverified: no doc comment*
<a id="member-entitycounts"></a>
- `entityCounts: EntityCounts` — *Unverified: no doc comment*
<a id="member-tieredindexstats"></a>
- `tieredIndexStats?: TieredIndexStatsSnapshot` — Phase 9: tier stats when `ctx.tieredPostingsIndex` is active.
<a id="member-observationdedup"></a>
- `observationDedup?: ObservationStoreStats` — Observation dedup ratio over the cached graph. Present only when `ctx.diagnostics({ observationDedup: true })` was requested AND the storage cache is loaded; otherwise `undefined`. Computed on a throwaway `ObservationStore`, never `ctx.observationStore`.

## See Also

[`DiagnosticsOptions`](DiagnosticsOptions.md) · [`TieredIndexStatsSnapshot`](TieredIndexStatsSnapshot.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/Diagnostics.ts#L54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/Diagnostics.ts#L54)

<!-- END GENERATED -->
