[MemoryJS Reference](../../index.md) / [utils](index.md) / ToolResponse

# ToolResponse

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/utils/formatters.ts:18`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/formatters.ts#L18)

**Usage**

```ts
type ToolResponse
```

MCP Tool Response type - uses the exact shape expected by the SDK. The 'as const' assertion ensures the type literal is preserved.

## Import

```ts
import type { ToolResponse } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type ToolResponse = {
  content: Array<{ type: 'text'; text: string }>;
  isError?: boolean;
};
```

## See Also

[`applyPagination`](applyPagination.md) · [`formatErrorResponse`](formatErrorResponse.md) · [`formatRawResponse`](formatRawResponse.md) · [`formatTextResponse`](formatTextResponse.md) · [`formatToolResponse`](formatToolResponse.md) · [`getPaginationMeta`](getPaginationMeta.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/formatters.ts#L18`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/formatters.ts#L18)

<!-- END GENERATED -->
