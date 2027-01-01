[MemoryJS Reference](../../index.md) / [utils](index.md) / getPaginationMeta

# getPaginationMeta

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/formatters.ts:174`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/formatters.ts#L174)

**Usage**

```ts
getPaginationMeta(totalCount, offset?, limit?)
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

### TypeScript signatures

```ts
function getPaginationMeta(totalCount: number, offset?: number, limit?: number): { totalCount: number; offset: number; limit: number; hasMore: boolean; pageNumber: number; totalPages: number; }
```

## See Also

[`applyPagination`](applyPagination.md) · [`formatErrorResponse`](formatErrorResponse.md) · [`formatRawResponse`](formatRawResponse.md) · [`formatTextResponse`](formatTextResponse.md) · [`formatToolResponse`](formatToolResponse.md) · [`paginateArray`](paginateArray.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/formatters.ts#L174`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/formatters.ts#L174)

<!-- END GENERATED -->
