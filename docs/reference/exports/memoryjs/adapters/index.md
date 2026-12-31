[MemoryJS Reference](../../index.md) / adapters

# adapters

<!-- BEGIN GENERATED (api-docs-gen) -->

33 public exports in category **adapters**.

| Export | Kind | Description |
| --- | --- | --- |
| [`AmrToolDeps`](AmrToolDeps.md) | interface | Dependencies of {@link createAmrTools}. |
| [`AmrToolDescriptor`](AmrToolDescriptor.md) | type | Descriptor of one tool, in the shape an MCP `tools/list` entry needs. |
| [`AmrToolResult`](AmrToolResult.md) | type | Result of one AMR tool call. Same shape as the Recursa tool results. |
| [`AmrToolSet`](AmrToolSet.md) | type | The tool set a downstream server wraps. Stateless: `call` may run concurrently. |
| [`ApiKeyAuthMiddleware`](ApiKeyAuthMiddleware.md) | class | Validates inbound API keys and enforces per-route scopes. |
| [`ApiKeyAuthOptions`](ApiKeyAuthOptions.md) | interface | Constructor options for {@link ApiKeyAuthMiddleware}. |
| [`AuthContext`](AuthContext.md) | interface | Authenticated principal attached to the request as `req.auth`. |
| [`AuthOutcome`](AuthOutcome.md) | type | Result of an `authenticate` call. |
| [`createAmrTools`](createAmrTools.md) | function | Build the AMR tool set over a context and one fixed root. |
| [`createRecursaTools`](createRecursaTools.md) | function | Build the tool set over a context. Each call of a tool builds its own learning loop, so the returned set holds no state and is safe to share |
| [`DEFAULT_WRITE_SCOPE`](DEFAULT_WRITE_SCOPE.md) | const | Default scope demanded for mutating HTTP methods. |
| [`extractToolName`](extractToolName.md) | function | Best-effort extraction of a tool name from an arbitrary MCP-like envelope. Returns `'unknown'` when no recognized shape matches. |
| [`LangChainMemoryAdapter`](LangChainMemoryAdapter.md) | class | Bridge from LangChain's chat-memory protocol to the MemoryJS `MemoryEngine`. Each `saveContext` call appends a user turn and an assistant tu |
| [`MCPToolObserverAdapter`](MCPToolObserverAdapter.md) | class | Wraps MCP tool handlers so a `ToolCallObserver` records each call. |
| [`paginate`](paginate.md) | function | Slice `items` into a page. Reports `total` (full-source count) so clients can size their UI. Emits `nextCursor` only when more items remain  |
| [`PaginatedResult`](PaginatedResult.md) | interface | One page of items, with the source total and an optional cursor to the next page. |
| [`PaginationParams`](PaginationParams.md) | interface | pagination — offset/limit + next-cursor helpers for REST handlers. |
| [`ParsePaginationOptions`](ParsePaginationOptions.md) | interface | Limits that `parsePaginationParams` applies to parsed query parameters. |
| [`parsePaginationParams`](parsePaginationParams.md) | function | Parse `limit` and `offset` from a query-params record. Garbage input falls back to defaults silently — REST clients shouldn't get a 400 for  |
| [`RateLimiter`](RateLimiter.md) | class | Token-bucket limiter with idle expiry and a hard bucket cap (LRU eviction). State is per process. |
| [`RateLimiterConfig`](RateLimiterConfig.md) | interface | RateLimiter — in-memory token-bucket rate limiter for REST handlers. |
| [`RateLimitVerdict`](RateLimitVerdict.md) | interface | Outcome of {@link RateLimiter.check} or {@link RateLimiter.peek}. |
| [`RecursaToolDeps`](RecursaToolDeps.md) | interface | Dependencies of {@link createRecursaTools}. Every field is optional. |
| [`RecursaToolDescriptor`](RecursaToolDescriptor.md) | type | Descriptor of one tool, in the shape an MCP `tools/list` entry needs. |
| [`RecursaToolResult`](RecursaToolResult.md) | type | Outcome of one tool call. A success carries the JSON result; a failure carries a stable code and a bounded message. `call` never rejects. |
| [`RecursaToolSet`](RecursaToolSet.md) | type | The tool set a downstream server wraps, in the section 3.8 order. Stateless: `call` may run concurrently. |
| [`RestHandler`](RestHandler.md) | type | Handler signature. Async; thrown errors become a 500 unless they carry an integer HTTP error `status` from 400–599. The response body carrie |
| [`RestMethod`](RestMethod.md) | type | HTTP methods this router handles. |
| [`RestRequest`](RestRequest.md) | interface | Framework-agnostic request envelope. |
| [`RestResponse`](RestResponse.md) | interface | Framework-agnostic response envelope. |
| [`RestRouter`](RestRouter.md) | class | Dispatch table over typed routes. |
| [`RestRouterOptions`](RestRouterOptions.md) | interface | Optional router configuration. |
| [`RouteDefinition`](RouteDefinition.md) | interface | Pattern-based route definition. The pattern uses `:name` segments (Express-style) which become `params[name]` on the dispatched request. No  |

<!-- END GENERATED -->
