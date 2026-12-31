[MemoryJS Reference](../../index.md) / [utils](index.md) / CachePressureSnapshot

# CachePressureSnapshot

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/CachePressureCoordinator.ts:43`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/CachePressureCoordinator.ts#L43)

**Usage**

```ts
interface CachePressureSnapshot
```

Read-only snapshot of coordinator state.

## Import

```ts
import type { CachePressureSnapshot } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface CachePressureSnapshot
```

## Public Members

<a id="member-enabled"></a>
- `enabled: boolean` — *Unverified: no doc comment*
<a id="member-budgetentries"></a>
- `budgetEntries: number` — *Unverified: no doc comment*
<a id="member-totalentries"></a>
- `totalEntries: number` — *Unverified: no doc comment*
<a id="member-caches"></a>
- `caches: { name: string; entries: number; share: number; }[]` — *Unverified: no doc comment*

## See Also

[`CachePressureCoordinator`](CachePressureCoordinator.md) · [`PressureAwareCache`](PressureAwareCache.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/CachePressureCoordinator.ts#L43`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/CachePressureCoordinator.ts#L43)

<!-- END GENERATED -->
