[MemoryJS Reference](../../index.md) / [utils](index.md) / filterByModifiedDate

# filterByModifiedDate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:556`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/entityUtils.ts#L556)

**Usage**

```ts
filterByModifiedDate(entities, startDate, endDate)
```

Filters entities by last modified date range.

## Import

```ts
import { filterByModifiedDate } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** entities - Array of entities to filter
- **Param:** startDate - Start of date range (inclusive)
- **Param:** endDate - End of date range (inclusive)
- **Returns:** Filtered entities modified within the date range

## TypeScript Signatures

```ts
function filterByModifiedDate(entities: Entity[], startDate?: string, endDate?: string): Entity[]
```

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L556`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/entityUtils.ts#L556)

<!-- END GENERATED -->
