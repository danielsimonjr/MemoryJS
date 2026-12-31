[MemoryJS Reference](../../index.md) / [utils](index.md) / getPaginationMeta

# getPaginationMeta

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/formatters.ts:174`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/formatters.ts#L174)

**Usage**

```ts
getPaginationMeta(totalCount, offset, limit)
```

Calculates pagination metadata for a result set.

## Import

```ts
import { getPaginationMeta } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** totalCount - Total number of items
- **Param:** offset - Current offset
- **Param:** limit - Current limit
- **Returns:** Pagination metadata

## TypeScript Signatures

```ts
function getPaginationMeta(totalCount: number, offset?: number, limit?: number): { totalCount: number; offset: number; limit: number; hasMore: boolean; pageNumber: number; totalPages: number; }
```

## See Also

[`applyPagination`](applyPagination.md) · [`formatErrorResponse`](formatErrorResponse.md) · [`formatRawResponse`](formatRawResponse.md) · [`formatTextResponse`](formatTextResponse.md) · [`formatToolResponse`](formatToolResponse.md) · [`paginateArray`](paginateArray.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/formatters.ts#L174`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/formatters.ts#L174)

<!-- END GENERATED -->
