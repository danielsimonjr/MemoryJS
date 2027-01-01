[MemoryJS Reference](../../index.md) / [adapters](index.md) / LangChainMemoryAdapter

# LangChainMemoryAdapter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/adapters/LangChainMemoryAdapter.ts:78`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/LangChainMemoryAdapter.ts#L78)

**Usage**

```ts
new LangChainMemoryAdapter(ctx, options?)
```

Bridge from LangChain's chat-memory protocol to the MemoryJS `MemoryEngine`. Each `saveContext` call appends a user turn and an assistant turn (in that order) to the session; `loadMemoryVariables` surfaces the most recent turns as `ChatMessage[]` or a joined string, matching LangChain's `returnMessages` switch.

## Import

```ts
import { LangChainMemoryAdapter } from '@danielsimonjr/memoryjs';
```

## Details

- Use the adapter as if it were a `BaseChatMemory`:
- ```typescript const adapter = new LangChainMemoryAdapter(ctx, { sessionId: 'chat-42' }); await adapter.saveContext({ input: 'hello' }, { output: 'hi there' }); const { history } = await adapter.loadMemoryVariables({}); ```
- For full LangChain integration, callers can subclass `BaseChatMemory` and forward the methods to this adapter — keeps the adapter and the `langchain` package decoupled.

### TypeScript signatures

```ts
class LangChainMemoryAdapter
new LangChainMemoryAdapter(ctx: ManagerContext, options?: LangChainMemoryAdapterOptions): LangChainMemoryAdapter
```

## Public Members

<a id="member-memorykeys"></a>
- `memoryKeys: string[]` — Memory variable keys this adapter writes back into LangChain's chain.
<a id="member-loadmemoryvariables"></a>
- `loadMemoryVariables(_values?: Record<string, unknown>): Promise<MemoryVariables>` — Read the most recent turns for the configured session. Returns `{ [memoryKey]: ChatMessage[] | string }` based on the `returnString` flag — matches LangChain's `returnMessages` behaviour.
<a id="member-savecontext"></a>
- `saveContext(inputs: MemoryInputs, outputs: Record<string, unknown>): Promise<void>` — Save a single (user input, assistant output) pair. LangChain's `BaseChatMemory.saveContext` calls this once per turn pair.
<a id="member-clear"></a>
- `clear(): Promise<void>` — Drop every turn for the configured session — matches LangChain's `BaseChatMemory.clear()`.

## See Also

[`AmrToolDeps`](AmrToolDeps.md) · [`AmrToolDescriptor`](AmrToolDescriptor.md) · [`AmrToolResult`](AmrToolResult.md) · [`AmrToolSet`](AmrToolSet.md) · [`ApiKeyAuthMiddleware`](ApiKeyAuthMiddleware.md) · [`ApiKeyAuthOptions`](ApiKeyAuthOptions.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/LangChainMemoryAdapter.ts#L78`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/LangChainMemoryAdapter.ts#L78)

<!-- END GENERATED -->
