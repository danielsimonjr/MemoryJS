[MemoryJS Reference](../../index.md) / [utils](index.md) / removeTags

# removeTags

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:341`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L341)

**Usage**

```ts
removeTags(existingTags, tagsToRemove)
```

Removes specified tags from an existing tag array. Comparison is case-insensitive.

## Import

```ts
import { removeTags } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** existingTags - Current tags (may be undefined)
- **Param:** tagsToRemove - Tags to remove
- **Returns:** Tags array with specified tags removed

### TypeScript signatures

```ts
function removeTags(existingTags: string[] | undefined, tagsToRemove: string[]): string[]
```

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L341`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L341)

<!-- END GENERATED -->
