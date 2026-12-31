[MemoryJS Reference](../../index.md) / [utils](index.md) / deepFreeze

# deepFreeze

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/graphCopy.ts:74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/graphCopy.ts#L74)

**Usage**

```ts
deepFreeze(value)
```

Recursively freeze `value` and every nested object.

## Import

```ts
import { deepFreeze } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** value - Value to freeze in place
- **Returns:** The same value, now deep-frozen

### TypeScript signatures

```ts
function deepFreeze<T>(value: T): T
```

## See Also

[`borrowGraphView`](borrowGraphView.md) · [`deepCopyPlain`](deepCopyPlain.md) · [`isReadViewGuardEnabled`](isReadViewGuardEnabled.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/graphCopy.ts#L74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/graphCopy.ts#L74)

<!-- END GENERATED -->
