[MemoryJS Reference](../../index.md) / [utils](index.md) / formatErrorResponse

# formatErrorResponse

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/formatters.ts:68`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/formatters.ts#L68)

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

### TypeScript signatures

```ts
function formatErrorResponse(error: Error | string): { content: { type: 'text'; text: string; }[]; isError: boolean; }
```

## See Also

[`applyPagination`](applyPagination.md) · [`formatRawResponse`](formatRawResponse.md) · [`formatTextResponse`](formatTextResponse.md) · [`formatToolResponse`](formatToolResponse.md) · [`getPaginationMeta`](getPaginationMeta.md) · [`paginateArray`](paginateArray.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/formatters.ts#L68`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/formatters.ts#L68)

<!-- END GENERATED -->
