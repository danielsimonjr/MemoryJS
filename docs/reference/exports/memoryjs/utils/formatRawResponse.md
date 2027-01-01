[MemoryJS Reference](../../index.md) / [utils](index.md) / formatRawResponse

# formatRawResponse

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/formatters.ts:56`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/formatters.ts#L56)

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

### TypeScript signatures

```ts
function formatRawResponse(content: string): { content: { type: 'text'; text: string; }[]; }
```

## See Also

[`applyPagination`](applyPagination.md) · [`formatErrorResponse`](formatErrorResponse.md) · [`formatTextResponse`](formatTextResponse.md) · [`formatToolResponse`](formatToolResponse.md) · [`getPaginationMeta`](getPaginationMeta.md) · [`paginateArray`](paginateArray.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/formatters.ts#L56`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/formatters.ts#L56)

<!-- END GENERATED -->
