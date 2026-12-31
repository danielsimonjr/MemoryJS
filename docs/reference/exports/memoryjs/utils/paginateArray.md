[MemoryJS Reference](../../index.md) / [utils](index.md) / paginateArray

# paginateArray

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/formatters.ts:157`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/formatters.ts#L157)

**Usage**

```ts
paginateArray(items, offset, limit)
```

Applies pagination using raw offset and limit values. Combines validation and application in one call.

## Import

```ts
import { paginateArray } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** items - Array to paginate
- **Param:** offset - Starting position
- **Param:** limit - Maximum results
- **Returns:** Paginated slice of the array

## TypeScript Signatures

```ts
function paginateArray<T>(items: T[], offset?: number, limit?: number): T[]
```

## See Also

[`applyPagination`](applyPagination.md) · [`formatErrorResponse`](formatErrorResponse.md) · [`formatRawResponse`](formatRawResponse.md) · [`formatTextResponse`](formatTextResponse.md) · [`formatToolResponse`](formatToolResponse.md) · [`getPaginationMeta`](getPaginationMeta.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/formatters.ts#L157`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/formatters.ts#L157)

<!-- END GENERATED -->
