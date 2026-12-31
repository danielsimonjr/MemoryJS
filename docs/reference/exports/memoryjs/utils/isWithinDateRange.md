[MemoryJS Reference](../../index.md) / [utils](index.md) / isWithinDateRange

# isWithinDateRange

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:369`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L369)

**Usage**

```ts
isWithinDateRange(date, start?, end?)
```

Check if a date falls within a specified range.

## Import

```ts
import { isWithinDateRange } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** date - ISO 8601 date string to check (may be undefined)
- **Param:** start - Optional start date (inclusive)
- **Param:** end - Optional end date (inclusive)
- **Returns:** True if date is within range or no filters are set

### TypeScript signatures

```ts
function isWithinDateRange(date: string | undefined, start?: string, end?: string): boolean
```

## Examples

**In[1]:=**
```ts
isWithinDateRange('2024-06-15T00:00:00Z', '2024-01-01T00:00:00Z', '2024-12-31T23:59:59Z'); // true
isWithinDateRange('2024-06-15T00:00:00Z', '2024-07-01T00:00:00Z'); // false
isWithinDateRange(undefined); // true (no filters)
isWithinDateRange(undefined, '2024-01-01T00:00:00Z'); // false (has filter but no date)
```
*Not executed during generation.*

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L369`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/entityUtils.ts#L369)

<!-- END GENERATED -->
