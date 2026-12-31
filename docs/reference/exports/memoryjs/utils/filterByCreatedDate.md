[MemoryJS Reference](../../index.md) / [utils](index.md) / filterByCreatedDate

# filterByCreatedDate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:540`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L540)

**Usage**

```ts
filterByCreatedDate(entities, startDate?, endDate?)
```

Filters entities by creation date range.

## Import

```ts
import { filterByCreatedDate } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** entities - Array of entities to filter
- **Param:** startDate - Start of date range (inclusive)
- **Param:** endDate - End of date range (inclusive)
- **Returns:** Filtered entities created within the date range

### TypeScript signatures

```ts
function filterByCreatedDate(entities: Entity[], startDate?: string, endDate?: string): Entity[]
```

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L540`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L540)

<!-- END GENERATED -->
