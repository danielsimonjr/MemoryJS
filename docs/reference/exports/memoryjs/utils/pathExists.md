[MemoryJS Reference](../../index.md) / [utils](index.md) / pathExists

# pathExists

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/confinedPath.ts:64`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/confinedPath.ts#L64)

**Usage**

```ts
pathExists(p)
```

Whether `p` exists. The check does not follow a final symlink.

## Import

```ts
import { pathExists } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** p - Absolute path.
- **Returns:** True when lstat finds an entry.

## TypeScript Signatures

```ts
function pathExists(p: string): Promise<boolean>
```

## See Also

[`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md) · [`addUniqueTags`](addUniqueTags.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/confinedPath.ts#L64`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/confinedPath.ts#L64)

<!-- END GENERATED -->
