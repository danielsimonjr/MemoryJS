[MemoryJS Reference](../../index.md) / [agent](index.md) / completeWithBudget

# completeWithBudget

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/CompletionProvider.ts:78`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/CompletionProvider.ts#L78)

**Usage**

```ts
completeWithBudget(p, prompt, opts)
```

Complete with a wall-clock timeout and output-character budget.

## Import

```ts
import { completeWithBudget } from '@danielsimonjr/memoryjs';
```

## Details

- A response that arrives after `timeoutMs` is discarded (`ok: false`). When `getLastUsage` is absent or returns undefined, usage is `ceil(chars / 4)` marked `approximate: true`. Output longer than `maxOutputChars` is truncated to that prefix and reported with `truncated: true` so a downstream JSON parse failure can be attributed to the budget rather than to the model.

## TypeScript Signatures

```ts
function completeWithBudget(p: PGCompletionProvider, prompt: string, opts: { timeoutMs: number; maxOutputChars: number; signal?: AbortSignal; }): Promise<{ ok: true; text: string; truncated: boolean; usage: { input: number; output: number; approximate: boolean; }; } | { ok: false; error: string; usage?: { input: number; output: number; approximate: boolean; }; }>
```

## See Also

[`adaptLLMProvider`](adaptLLMProvider.md) · [`PGCompletionProvider`](PGCompletionProvider.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/CompletionProvider.ts#L78`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/CompletionProvider.ts#L78)

<!-- END GENERATED -->
