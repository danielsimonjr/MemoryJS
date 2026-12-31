[MemoryJS Reference](../../index.md) / [utils](index.md) / IndexHealthSources

# IndexHealthSources

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/IndexHealthMonitor.ts:34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/IndexHealthMonitor.ts#L34)

**Usage**

```ts
interface IndexHealthSources
```

Sources the monitor reads. Each is optional so callers can wire only the subsystems they have available.

## Import

```ts
import type { IndexHealthSources } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface IndexHealthSources
```

## Public Members

<a id="member-rankedsearch"></a>
- `rankedSearch?: { getIndexHealth(): IndexHealthSnapshot; }` — Object exposing `getIndexHealth()` — typically a `RankedSearch`.
<a id="member-embeddinghealth"></a>
- `embeddingHealth?: (() => IndexHealthSnapshot)` — An optional embedding-provider snapshot supplier.

## See Also

[`IndexHealthMonitor`](IndexHealthMonitor.md) · [`IndexHealthReport`](IndexHealthReport.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/IndexHealthMonitor.ts#L34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/IndexHealthMonitor.ts#L34)

<!-- END GENERATED -->
