[MemoryJS Reference](../../index.md) / [utils](index.md) / filterByImportance

# filterByImportance

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:519`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/entityUtils.ts#L519)

**Usage**

```ts
filterByImportance(entities, minImportance, maxImportance)
```

Filters entities by importance range. Returns all entities if no importance filters are specified.

## Import

```ts
import { filterByImportance } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** entities - Array of entities to filter
- **Param:** minImportance - Minimum importance filter (inclusive)
- **Param:** maxImportance - Maximum importance filter (inclusive)
- **Returns:** Filtered entities within the importance range

## TypeScript Signatures

```ts
function filterByImportance(entities: Entity[], minImportance?: number, maxImportance?: number): Entity[]
```

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L519`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/entityUtils.ts#L519)

<!-- END GENERATED -->
