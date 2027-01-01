[MemoryJS Reference](../../index.md) / [utils](index.md) / filterByTags

# filterByTags

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:300`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L300)

**Usage**

```ts
filterByTags(entities, searchTags)
```

Filters entities by tag match. Returns all entities if searchTags is empty or undefined.

## Import

```ts
import { filterByTags } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** entities - Array of entities with optional tags property
- **Param:** searchTags - Tags to filter by
- **Returns:** Filtered entities that have at least one matching tag

### TypeScript signatures

```ts
function filterByTags<T extends { tags?: string[]; }>(entities: T[], searchTags: string[] | undefined): T[]
```

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L300`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L300)

<!-- END GENERATED -->
