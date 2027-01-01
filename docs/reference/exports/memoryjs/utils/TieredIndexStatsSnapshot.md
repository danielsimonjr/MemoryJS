[MemoryJS Reference](../../index.md) / [utils](index.md) / TieredIndexStatsSnapshot

# TieredIndexStatsSnapshot

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/Diagnostics.ts:41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/Diagnostics.ts#L41)

**Usage**

```ts
interface TieredIndexStatsSnapshot
```

Phase 9 task 74: optional tier-stats snapshot from `ITieredIndex.stats()`. Present when `MEMORY_TIERED_INDEX=true` activated a posting-list cache; otherwise `undefined`.

## Import

```ts
import type { TieredIndexStatsSnapshot } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface TieredIndexStatsSnapshot
```

## Public Members

<a id="member-hits"></a>
- `hits: number` — *Unverified: no doc comment*
<a id="member-misses"></a>
- `misses: number` — *Unverified: no doc comment*
<a id="member-promotions"></a>
- `promotions: number` — *Unverified: no doc comment*
<a id="member-demotions"></a>
- `demotions: number` — *Unverified: no doc comment*
<a id="member-pertierhits"></a>
- `perTierHits: Record<string, number>` — *Unverified: no doc comment*
<a id="member-hitrate"></a>
- `hitRate: number` — Convenience: hits / (hits + misses), or 0 when no traffic.

## See Also

[`DiagnosticsOptions`](DiagnosticsOptions.md) · [`DiagnosticsReport`](DiagnosticsReport.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/Diagnostics.ts#L41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/Diagnostics.ts#L41)

<!-- END GENERATED -->
