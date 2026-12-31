[MemoryJS Reference](../../index.md) / [agent](index.md) / adaptLLMProvider

# adaptLLMProvider

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/CompletionProvider.ts:32`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/CompletionProvider.ts#L32)

**Usage**

```ts
adaptLLMProvider(p)
```

Adapt a search-layer {@link LLMProvider} (optional `getLastUsage`) to {@link PGCompletionProvider}. The base `complete(prompt)` signature has no AbortSignal; budgeted cancellation is enforced by {@link completeWithBudget}.

## Import

```ts
import { adaptLLMProvider } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function adaptLLMProvider(p: LLMProvider & { getLastUsage?(): { inputTokens: number; outputTokens: number; } | undefined; }): PGCompletionProvider
```

## See Also

[`completeWithBudget`](completeWithBudget.md) · [`PGCompletionProvider`](PGCompletionProvider.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/CompletionProvider.ts#L32`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/CompletionProvider.ts#L32)

<!-- END GENERATED -->
