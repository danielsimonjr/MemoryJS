[MemoryJS Reference](../../index.md) / [utils](index.md) / parseDateRange

# parseDateRange

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/entityUtils.ts:420`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/entityUtils.ts#L420)

**Usage**

```ts
parseDateRange(startDate, endDate)
```

Parse and validate date range strings.

## Import

```ts
import { parseDateRange } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** startDate - Optional ISO 8601 start date
- **Param:** endDate - Optional ISO 8601 end date
- **Returns:** Parsed Date objects or null

## TypeScript Signatures

```ts
function parseDateRange(startDate?: string, endDate?: string): { start: Date | null; end: Date | null; }
```

## See Also

[`addUniqueTags`](addUniqueTags.md) · [`CommonSearchFilters`](CommonSearchFilters.md) · [`defaultMemoryPath`](defaultMemoryPath.md) · [`ensureMemoryFilePath`](ensureMemoryFilePath.md) · [`entityExists`](entityExists.md) · [`entityPassesFilters`](entityPassesFilters.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/entityUtils.ts#L420`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/entityUtils.ts#L420)

<!-- END GENERATED -->
