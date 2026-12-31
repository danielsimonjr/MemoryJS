[MemoryJS Reference](../../index.md) / [utils](index.md) / deepCopyPlain

# deepCopyPlain

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/graphCopy.ts:32`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/graphCopy.ts#L32)

**Usage**

```ts
deepCopyPlain(value)
```

Deep-copy plain JSON-shaped data.

## Import

```ts
import { deepCopyPlain } from '@danielsimonjr/memoryjs';
```

## Details

- Arrays and plain objects are copied recursively. `Date` values are copied. Any other object (a class instance, Map, Set) is copied with `structuredClone`. Measured at 10k entities and 20k relations, this copier takes about 3 ms, and `structuredClone` of the same graph takes about 42 ms.
- **Param:** value - Value to copy
- **Returns:** An independent copy that shares no objects with `value`

## TypeScript Signatures

```ts
function deepCopyPlain<T>(value: T): T
```

## See Also

[`borrowGraphView`](borrowGraphView.md) · [`deepFreeze`](deepFreeze.md) · [`isReadViewGuardEnabled`](isReadViewGuardEnabled.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/graphCopy.ts#L32`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/graphCopy.ts#L32)

<!-- END GENERATED -->
