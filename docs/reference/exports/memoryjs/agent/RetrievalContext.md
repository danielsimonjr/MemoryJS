[MemoryJS Reference](../../index.md) / [agent](index.md) / RetrievalContext

# RetrievalContext

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/retrieval/ActiveRetrievalController.ts:29`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/retrieval/ActiveRetrievalController.ts#L29)

**Usage**

```ts
interface RetrievalContext
```

Caller-supplied context for a retrieval decision.

## Import

```ts
import type { RetrievalContext } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/agent/retrieval/ActiveRetrievalController.ts#L29`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/retrieval/ActiveRetrievalController.ts#L29)

<!-- END GENERATED -->
