[MemoryJS Reference](../../index.md) / [utils](index.md) / pathExists

# pathExists

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/confinedPath.ts:64`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/confinedPath.ts#L64)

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

### TypeScript signatures

```ts
function pathExists(p: string): Promise<boolean>
```

## See Also

[`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md) · [`addUniqueTags`](addUniqueTags.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/confinedPath.ts#L64`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/confinedPath.ts#L64)

<!-- END GENERATED -->
