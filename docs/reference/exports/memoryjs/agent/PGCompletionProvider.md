[MemoryJS Reference](../../index.md) / [agent](index.md) / PGCompletionProvider

# PGCompletionProvider

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/CompletionProvider.ts:21`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/CompletionProvider.ts#L21)

**Usage**

```ts
interface PGCompletionProvider
```

Text-completion provider for Procedural Graph guidance and refinement.

## Import

```ts
import type { PGCompletionProvider } from '@danielsimonjr/memoryjs';
```

## Details

- `complete` returns the model output for a prompt and honours an optional abort signal. `getLastUsage` reports the token usage of the last call, if the provider knows it. `identity` names the model for run manifests.

### TypeScript signatures

```ts
interface PGCompletionProvider
```

## Public Members

<a id="member-complete"></a>
- `complete(prompt: string, opts?: { signal?: AbortSignal; }): Promise<string>` — *Unverified: no doc comment*
<a id="member-getlastusage"></a>
- `getLastUsage?(): { inputTokens: number; outputTokens: number; } | undefined` — *Unverified: no doc comment*
<a id="member-identity"></a>
- `readonly identity?: string` — *Unverified: no doc comment*

## See Also

[`adaptLLMProvider`](adaptLLMProvider.md) · [`completeWithBudget`](completeWithBudget.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/CompletionProvider.ts#L21`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/CompletionProvider.ts#L21)

<!-- END GENERATED -->
