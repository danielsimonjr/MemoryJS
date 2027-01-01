[MemoryJS Reference](../../index.md) / [utils](index.md) / DiagnosticsOptions

# DiagnosticsOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/Diagnostics.ts:73`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/Diagnostics.ts#L73)

**Usage**

```ts
interface DiagnosticsOptions
```

Options for `ctx.diagnostics()`. Everything is opt-in; the no-argument call keeps the report shape it had before these options existed.

## Import

```ts
import type { DiagnosticsOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DiagnosticsOptions
```

## Public Members

<a id="member-observationdedup"></a>
- `observationDedup?: boolean` — When true, interns every observation of the cached graph into a throwaway `ObservationStore` and reports the dedup ratio. O(total observations); skipped (field left `undefined`) when nothing is cached.

## See Also

[`DiagnosticsReport`](DiagnosticsReport.md) · [`TieredIndexStatsSnapshot`](TieredIndexStatsSnapshot.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/Diagnostics.ts#L73`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/Diagnostics.ts#L73)

<!-- END GENERATED -->
