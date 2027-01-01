[MemoryJS Reference](../../index.md) / [utils](index.md) / isWithinImportanceRange

# isWithinImportanceRange

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:483`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L483)

**Usage**

```ts
isWithinImportanceRange(importance, minImportance?, maxImportance?)
```

Checks if an entity's importance is within the specified range. Entities without importance are treated as not matching if any filter is set.

## Import

```ts
import { isWithinImportanceRange } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** importance - The entity's importance value (may be undefined)
- **Param:** minImportance - Minimum importance filter (inclusive)
- **Param:** maxImportance - Maximum importance filter (inclusive)
- **Returns:** true if importance is within range or no filters are set

### TypeScript signatures

```ts
function isWithinImportanceRange(importance: number | undefined, minImportance?: number, maxImportance?: number): boolean
```

## Examples

**In[1]:=**
```ts
// Check if entity passes importance filter
if (isWithinImportanceRange(entity.importance, 5, 10)) {
  // Entity has importance between 5 and 10
}
```
*Not executed during generation.*

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L483`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L483)

<!-- END GENERATED -->
