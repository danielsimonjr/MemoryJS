[MemoryJS Reference](../../index.md) / [utils](index.md) / isReadViewGuardEnabled

# isReadViewGuardEnabled

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/graphCopy.ts:145`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/graphCopy.ts#L145)

**Usage**

```ts
isReadViewGuardEnabled()
```

True when read views must be guarded against mutation.

## Import

```ts
import { isReadViewGuardEnabled } from '@danielsimonjr/memoryjs';
```

## Details

- The guard is on unless `NODE_ENV` is `production`. The environment is read on each call, so a process can change it at runtime.

### TypeScript signatures

```ts
function isReadViewGuardEnabled(): boolean
```

## See Also

[`borrowGraphView`](borrowGraphView.md) · [`deepCopyPlain`](deepCopyPlain.md) · [`deepFreeze`](deepFreeze.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/graphCopy.ts#L145`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/graphCopy.ts#L145)

<!-- END GENERATED -->
