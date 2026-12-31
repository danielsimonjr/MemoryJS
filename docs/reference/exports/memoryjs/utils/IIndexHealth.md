[MemoryJS Reference](../../index.md) / [utils](index.md) / IIndexHealth

# IIndexHealth

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/IIndexHealth.ts:44`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/IIndexHealth.ts#L44)

**Usage**

```ts
interface IIndexHealth
```

Implemented by anything that can report its current health.

## Import

```ts
import type { IIndexHealth } from '@danielsimonjr/memoryjs';
```

## Details

- Adoption is incremental: the aggregator in `IndexHealthMonitor` probes for a `health()` method via duck-typing, so non-implementers degrade gracefully.

## TypeScript Signatures

```ts
interface IIndexHealth
```

## Public Members

<a id="member-health"></a>
- `health(): IndexHealthSnapshot` — *Unverified: no doc comment*

## See Also

[`IndexHealthSnapshot`](IndexHealthSnapshot.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/IIndexHealth.ts#L44`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/IIndexHealth.ts#L44)

<!-- END GENERATED -->
