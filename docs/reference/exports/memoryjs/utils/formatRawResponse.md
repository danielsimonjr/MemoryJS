[MemoryJS Reference](../../index.md) / [utils](index.md) / formatRawResponse

# formatRawResponse

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/formatters.ts:56`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/formatters.ts#L56)

**Usage**

```ts
formatRawResponse(content)
```

Formats raw string content as an MCP tool response. Use for export formats that return pre-formatted strings (markdown, CSV, etc.)

## Import

```ts
import { formatRawResponse } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** content - Raw string content
- **Returns:** Formatted MCP tool response

## TypeScript Signatures

```ts
function formatRawResponse(content: string): { content: { type: "text"; text: string; }[]; }
```

## See Also

[`applyPagination`](applyPagination.md) · [`formatErrorResponse`](formatErrorResponse.md) · [`formatTextResponse`](formatTextResponse.md) · [`formatToolResponse`](formatToolResponse.md) · [`getPaginationMeta`](getPaginationMeta.md) · [`paginateArray`](paginateArray.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/formatters.ts#L56`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/formatters.ts#L56)

<!-- END GENERATED -->
