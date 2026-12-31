[MemoryJS Reference](../../index.md) / [utils](index.md) / formatTextResponse

# formatTextResponse

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/formatters.ts:43`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/formatters.ts#L43)

**Usage**

```ts
formatTextResponse(message)
```

Formats a simple text message as an MCP tool response. Use for success messages that don't need JSON formatting.

## Import

```ts
import { formatTextResponse } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** message - Plain text message
- **Returns:** Formatted MCP tool response

## TypeScript Signatures

```ts
function formatTextResponse(message: string): { content: { type: "text"; text: string; }[]; }
```

## See Also

[`applyPagination`](applyPagination.md) · [`formatErrorResponse`](formatErrorResponse.md) · [`formatRawResponse`](formatRawResponse.md) · [`formatToolResponse`](formatToolResponse.md) · [`getPaginationMeta`](getPaginationMeta.md) · [`paginateArray`](paginateArray.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/formatters.ts#L43`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/formatters.ts#L43)

<!-- END GENERATED -->
