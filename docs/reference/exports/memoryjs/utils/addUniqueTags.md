[MemoryJS Reference](../../index.md) / [utils](index.md) / addUniqueTags

# addUniqueTags

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:321`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L321)

**Usage**

```ts
addUniqueTags(existingTags, newTags)
```

Adds new tags to an existing tag array, avoiding duplicates. All tags are normalized to lowercase.

## Import

```ts
import { addUniqueTags } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** existingTags - Current tags (may be undefined)
- **Param:** newTags - Tags to add
- **Returns:** Combined tags array with no duplicates

### TypeScript signatures

```ts
function addUniqueTags(existingTags: string[] | undefined, newTags: string[]): string[]
```

## See Also

[`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md) · [`escapeCsvFormula`](escapeCsvFormula.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L321`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L321)

<!-- END GENERATED -->
