[MemoryJS Reference](../../index.md) / [utils](index.md) / formatToolResponse

# formatToolResponse

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/formatters.ts:30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/formatters.ts#L30)

**Usage**

```ts
formatToolResponse(data)
```

Formats data as an MCP tool response with JSON content. Centralizes the response format to ensure consistency and reduce duplication.

## Import

```ts
import { formatToolResponse } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** data - Any data to be JSON stringified
- **Returns:** Formatted MCP tool response

### TypeScript signatures

```ts
function formatToolResponse(data: unknown): { content: { type: 'text'; text: string; }[]; }
```

## See Also

[`applyPagination`](applyPagination.md) · [`formatErrorResponse`](formatErrorResponse.md) · [`formatRawResponse`](formatRawResponse.md) · [`formatTextResponse`](formatTextResponse.md) · [`getPaginationMeta`](getPaginationMeta.md) · [`paginateArray`](paginateArray.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/formatters.ts#L30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/formatters.ts#L30)

<!-- END GENERATED -->
