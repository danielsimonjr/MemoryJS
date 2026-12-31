[MemoryJS Reference](../../index.md) / [adapters](index.md) / MCPToolObserverAdapter

# MCPToolObserverAdapter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/adapters/MCPToolObserverAdapter.ts:50`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/MCPToolObserverAdapter.ts#L50)

**Usage**

```ts
new MCPToolObserverAdapter(observer)
```

Wraps MCP tool handlers so a `ToolCallObserver` records each call.

## Import

```ts
import { MCPToolObserverAdapter } from '@danielsimonjr/memoryjs';
```

## Details

- The adapter reads the tool name from the request envelope. It reports start, completion and error to the observer.

### TypeScript signatures

```ts
class MCPToolObserverAdapter
new MCPToolObserverAdapter(observer: ToolCallObserver): MCPToolObserverAdapter
```

## Public Members

<a id="member-wraptoolcall"></a>
- `wrapToolCall<T>(envelope: unknown, handler: () => Promise<T>): Promise<T>` — Run `handler` inside an observation window. On resolve calls `observeComplete`; on throw calls `observeError` and re-throws the original error (preserves stack and type). The handler is awaited once — callers retain control over retries and abort signals. An observer failure is logged at warn level and never changes the outcome of the tool call.

## See Also

[`extractToolName`](extractToolName.md) · [`AmrToolDeps`](AmrToolDeps.md) · [`AmrToolDescriptor`](AmrToolDescriptor.md) · [`AmrToolResult`](AmrToolResult.md) · [`AmrToolSet`](AmrToolSet.md) · [`ApiKeyAuthMiddleware`](ApiKeyAuthMiddleware.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/MCPToolObserverAdapter.ts#L50`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/MCPToolObserverAdapter.ts#L50)

<!-- END GENERATED -->
