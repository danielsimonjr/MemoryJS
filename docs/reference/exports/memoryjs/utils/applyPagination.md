[MemoryJS Reference](../../index.md) / [utils](index.md) / applyPagination

# applyPagination

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/formatters.ts:141`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/formatters.ts#L141)

**Usage**

```ts
applyPagination(items, pagination)
```

Applies pagination to an array of items.

## Import

```ts
import { applyPagination } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** items - Array to paginate
- **Param:** pagination - Validated pagination parameters
- **Returns:** Paginated slice of the array

## TypeScript Signatures

```ts
function applyPagination<T>(items: T[], pagination: ValidatedPagination): T[]
```

## Examples

**In[1]:=**
```ts
const pagination = validatePagination(offset, limit);
const pageResults = applyPagination(allResults, pagination);
```
*Not executed during generation.*

## See Also

[`formatErrorResponse`](formatErrorResponse.md) · [`formatRawResponse`](formatRawResponse.md) · [`formatTextResponse`](formatTextResponse.md) · [`formatToolResponse`](formatToolResponse.md) · [`getPaginationMeta`](getPaginationMeta.md) · [`paginateArray`](paginateArray.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/formatters.ts#L141`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/formatters.ts#L141)

<!-- END GENERATED -->
