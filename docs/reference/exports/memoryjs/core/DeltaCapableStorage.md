[MemoryJS Reference](../../index.md) / [core](index.md) / DeltaCapableStorage

# DeltaCapableStorage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/core/storageCapabilities.ts:16`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/storageCapabilities.ts#L16)

**Usage**

```ts
type DeltaCapableStorage
```

Storage whose five batch delta primitives are all present.

## Import

```ts
import type { DeltaCapableStorage } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type DeltaCapableStorage = IGraphStorage &
  Required<
    Pick<
      IGraphStorage,
      'appendEntities' | 'appendRelations' | 'updateEntities' | 'deleteEntities' | 'deleteRelations'
    >
  >;
```

## See Also

[`hasDeltaPrimitives`](hasDeltaPrimitives.md) · [`hasWriteLock`](hasWriteLock.md) · [`withStorageWriteLock`](withStorageWriteLock.md) · [`WriteLockableStorage`](WriteLockableStorage.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/storageCapabilities.ts#L16`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/storageCapabilities.ts#L16)

<!-- END GENERATED -->
