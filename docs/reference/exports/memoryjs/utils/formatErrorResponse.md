[MemoryJS Reference](../../index.md) / [utils](index.md) / formatErrorResponse

# formatErrorResponse

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/formatters.ts:68`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/formatters.ts#L68)

**Usage**

```ts
formatErrorResponse(error)
```

Formats an error as an MCP tool response with isError flag.

## Import

```ts
import { formatErrorResponse } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** error - Error object or message string
- **Returns:** Formatted MCP tool error response

## TypeScript Signatures

```ts
function formatErrorResponse(error: Error | string): { content: { type: "text"; text: string; }[]; isError: boolean; }
```

## See Also

[`applyPagination`](applyPagination.md) · [`formatRawResponse`](formatRawResponse.md) · [`formatTextResponse`](formatTextResponse.md) · [`formatToolResponse`](formatToolResponse.md) · [`getPaginationMeta`](getPaginationMeta.md) · [`paginateArray`](paginateArray.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/formatters.ts#L68`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/formatters.ts#L68)

<!-- END GENERATED -->
