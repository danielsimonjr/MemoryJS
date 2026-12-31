[MemoryJS Reference](../../index.md) / [utils](index.md) / hasMatchingTag

# hasMatchingTag

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:261`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/entityUtils.ts#L261)

**Usage**

```ts
hasMatchingTag(entityTags, searchTags)
```

Checks if an entity's tags include any of the specified search tags. Both inputs are normalized before comparison.

## Import

```ts
import { hasMatchingTag } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** entityTags - Tags on the entity (may be undefined)
- **Param:** searchTags - Tags to search for (may be undefined)
- **Returns:** true if any search tag matches any entity tag, false if no match or either is empty

## TypeScript Signatures

```ts
function hasMatchingTag(entityTags: string[] | undefined, searchTags: string[] | undefined): boolean
```

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L261`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/entityUtils.ts#L261)

<!-- END GENERATED -->
