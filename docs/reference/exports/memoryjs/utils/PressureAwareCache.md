[MemoryJS Reference](../../index.md) / [utils](index.md) / PressureAwareCache

# PressureAwareCache

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/CachePressureCoordinator.ts:30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/CachePressureCoordinator.ts#L30)

**Usage**

```ts
interface PressureAwareCache
```

A registered cache participating in coordinated eviction.

## Import

```ts
import type { PressureAwareCache } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PressureAwareCache
```

## Public Members

<a id="member-name"></a>
- `name: string` — Stable name for diagnostics.
<a id="member-currententries"></a>
- `currentEntries(): number` — Live entry count.
<a id="member-evictto"></a>
- `evictTo(targetEntries: number): void` — Drop entries until the cache is at or below `targetEntries`. May over-shoot. Should NOT throw.

## See Also

[`CachePressureCoordinator`](CachePressureCoordinator.md) · [`CachePressureSnapshot`](CachePressureSnapshot.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/CachePressureCoordinator.ts#L30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/CachePressureCoordinator.ts#L30)

<!-- END GENERATED -->
