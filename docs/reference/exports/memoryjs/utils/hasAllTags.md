[MemoryJS Reference](../../index.md) / [utils](index.md) / hasAllTags

# hasAllTags

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:281`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L281)

**Usage**

```ts
hasAllTags(entityTags, requiredTags)
```

Checks if entity tags include ALL of the specified required tags.

## Import

```ts
import { hasAllTags } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** entityTags - Tags on the entity (may be undefined)
- **Param:** requiredTags - All tags that must be present
- **Returns:** true if all required tags are present

### TypeScript signatures

```ts
function hasAllTags(entityTags: string[] | undefined, requiredTags: string[]): boolean
```

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L281`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L281)

<!-- END GENERATED -->
