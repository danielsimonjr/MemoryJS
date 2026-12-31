[MemoryJS Reference](../../index.md) / [utils](index.md) / validatePagination

# validatePagination

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/formatters.ts:111`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/formatters.ts#L111)

**Usage**

```ts
validatePagination(offset, limit)
```

Validates and normalizes pagination parameters. Ensures offset is non-negative and limit is within configured bounds.

## Import

```ts
import { validatePagination } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** offset - Starting position (default: 0)
- **Param:** limit - Maximum results to return (default: SEARCH_LIMITS.DEFAULT)
- **Returns:** Validated pagination parameters with helper methods

## TypeScript Signatures

```ts
function validatePagination(offset?: number, limit?: number): ValidatedPagination
```

## Examples

**In[1]:=**
```ts
const pagination = validatePagination(10, 50);
const results = items.slice(pagination.offset, pagination.offset + pagination.limit);
if (pagination.hasMore(items.length)) {
  console.log('More results available');
}
```
*Not executed during generation.*

## See Also

[`applyPagination`](applyPagination.md) · [`formatErrorResponse`](formatErrorResponse.md) · [`formatRawResponse`](formatRawResponse.md) · [`formatTextResponse`](formatTextResponse.md) · [`formatToolResponse`](formatToolResponse.md) · [`getPaginationMeta`](getPaginationMeta.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/formatters.ts#L111`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/formatters.ts#L111)

<!-- END GENERATED -->
