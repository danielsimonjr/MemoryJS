[MemoryJS Reference](../../index.md) / [utils](index.md) / entityPassesFilters

# entityPassesFilters

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:621`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L621)

**Usage**

```ts
entityPassesFilters(entity, filters)
```

Checks if an entity passes all the specified filters. Short-circuits on first failing filter for performance.

## Import

```ts
import { entityPassesFilters } from '@danielsimonjr/memoryjs';
```

## Details

- Note: Tag filtering should be handled separately using hasMatchingTag as it requires special normalization logic.
- **Param:** entity - Entity to check
- **Param:** filters - Filters to apply
- **Returns:** true if entity passes all filters

### TypeScript signatures

```ts
function entityPassesFilters(entity: Entity, filters: Omit<CommonSearchFilters, 'tags'>): boolean
```

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`escapeCsvFormula`](escapeCsvFormula.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L621`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L621)

<!-- END GENERATED -->
