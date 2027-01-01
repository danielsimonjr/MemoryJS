[MemoryJS Reference](../../index.md) / [agent](index.md) / adaptLLMProvider

# adaptLLMProvider

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/CompletionProvider.ts:32`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/CompletionProvider.ts#L32)

**Usage**

```ts
adaptLLMProvider(p)
```

Adapt a search-layer LLMProvider (optional `getLastUsage`) to PGCompletionProvider. The base `complete(prompt)` signature has no AbortSignal; budgeted cancellation is enforced by completeWithBudget.

## Import

```ts
import { adaptLLMProvider } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function adaptLLMProvider(p: LLMProvider & { getLastUsage?(): { inputTokens: number; outputTokens: number; } | undefined; }): PGCompletionProvider
```

## See Also

[`completeWithBudget`](completeWithBudget.md) · [`PGCompletionProvider`](PGCompletionProvider.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/CompletionProvider.ts#L32`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/CompletionProvider.ts#L32)

<!-- END GENERATED -->
