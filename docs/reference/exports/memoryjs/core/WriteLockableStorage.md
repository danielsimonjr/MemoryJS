[MemoryJS Reference](../../index.md) / [core](index.md) / WriteLockableStorage

# WriteLockableStorage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/core/storageCapabilities.ts:25`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/storageCapabilities.ts#L25)

**Usage**

```ts
type WriteLockableStorage
```

Storage that exposes a manager-level write lock.

## Import

```ts
import type { WriteLockableStorage } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type WriteLockableStorage = IGraphStorage & {
  graphMutex: NonNullable<IGraphStorage['graphMutex']>;
};
```

## See Also

[`DeltaCapableStorage`](DeltaCapableStorage.md) · [`hasDeltaPrimitives`](hasDeltaPrimitives.md) · [`hasWriteLock`](hasWriteLock.md) · [`withStorageWriteLock`](withStorageWriteLock.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/storageCapabilities.ts#L25`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/storageCapabilities.ts#L25)

<!-- END GENERATED -->
