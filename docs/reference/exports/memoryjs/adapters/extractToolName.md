[MemoryJS Reference](../../index.md) / [adapters](index.md) / extractToolName

# extractToolName

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/adapters/MCPToolObserverAdapter.ts:29`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/MCPToolObserverAdapter.ts#L29)

**Usage**

```ts
extractToolName(envelope)
```

Best-effort extraction of a tool name from an arbitrary MCP-like envelope. Returns `'unknown'` when no recognized shape matches.

## Import

```ts
import { extractToolName } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function extractToolName(envelope: unknown): string
```

## See Also

[`MCPToolObserverAdapter`](MCPToolObserverAdapter.md) · [`AmrToolDeps`](AmrToolDeps.md) · [`AmrToolDescriptor`](AmrToolDescriptor.md) · [`AmrToolResult`](AmrToolResult.md) · [`AmrToolSet`](AmrToolSet.md) · [`ApiKeyAuthMiddleware`](ApiKeyAuthMiddleware.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/MCPToolObserverAdapter.ts#L29`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/MCPToolObserverAdapter.ts#L29)

<!-- END GENERATED -->
