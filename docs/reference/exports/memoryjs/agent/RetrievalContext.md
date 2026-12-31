[MemoryJS Reference](../../index.md) / [agent](index.md) / RetrievalContext

# RetrievalContext

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/retrieval/ActiveRetrievalController.ts:29`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/retrieval/ActiveRetrievalController.ts#L29)

**Usage**

```ts
interface RetrievalContext
```

Caller-supplied context for a retrieval decision.

## Import

```ts
import type { RetrievalContext } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RetrievalContext
```

## Public Members

<a id="member-query"></a>
- `query: string` — Free-text query.
<a id="member-task"></a>
- `task?: string` — Optional task hint for `selectMemoryTypes`.
<a id="member-budgettokens"></a>
- `budgetTokens?: number` — Optional token budget cap.

## See Also

[`ActiveRetrievalConfig`](ActiveRetrievalConfig.md) · [`ActiveRetrievalController`](ActiveRetrievalController.md) · [`AdaptiveResult`](AdaptiveResult.md) · [`RetrievalDecision`](RetrievalDecision.md) · [`RetrievalRound`](RetrievalRound.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/retrieval/ActiveRetrievalController.ts#L29`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/retrieval/ActiveRetrievalController.ts#L29)

<!-- END GENERATED -->
