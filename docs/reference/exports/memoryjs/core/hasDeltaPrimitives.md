[MemoryJS Reference](../../index.md) / [core](index.md) / hasDeltaPrimitives

# hasDeltaPrimitives

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/core/storageCapabilities.ts:51`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/storageCapabilities.ts#L51)

**Usage**

```ts
hasDeltaPrimitives(storage)
```

True when the storage implements all five batch delta primitives. Both first-party backends do; minimal fakes typically do not.

## Import

```ts
import { hasDeltaPrimitives } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function hasDeltaPrimitives(storage: IGraphStorage): storage is DeltaCapableStorage
```

## See Also

[`DeltaCapableStorage`](DeltaCapableStorage.md) · [`hasWriteLock`](hasWriteLock.md) · [`withStorageWriteLock`](withStorageWriteLock.md) · [`WriteLockableStorage`](WriteLockableStorage.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/storageCapabilities.ts#L51`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/core/storageCapabilities.ts#L51)

<!-- END GENERATED -->
