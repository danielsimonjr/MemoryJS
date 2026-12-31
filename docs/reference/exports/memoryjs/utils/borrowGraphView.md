[MemoryJS Reference](../../index.md) / [utils](index.md) / borrowGraphView

# borrowGraphView

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/graphCopy.ts:159`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/graphCopy.ts#L159)

**Usage**

```ts
borrowGraphView(live)
```

Return the read view of a live cached graph.

## Import

```ts
import { borrowGraphView } from '@danielsimonjr/memoryjs';
```

## Details

- In production this returns `live` itself (O(1), no copy). Outside production it returns a deep-frozen copy, because storages update cached entities in place and the live cache cannot be frozen.
- **Param:** live - The storage's live cached graph
- **Returns:** The graph to hand to a `loadGraph` caller

## TypeScript Signatures

```ts
function borrowGraphView<T extends object>(live: T): T
```

## See Also

[`deepCopyPlain`](deepCopyPlain.md) · [`deepFreeze`](deepFreeze.md) · [`isReadViewGuardEnabled`](isReadViewGuardEnabled.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/graphCopy.ts#L159`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/graphCopy.ts#L159)

<!-- END GENERATED -->
