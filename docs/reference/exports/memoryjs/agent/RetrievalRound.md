[MemoryJS Reference](../../index.md) / [agent](index.md) / RetrievalRound

# RetrievalRound

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/retrieval/ActiveRetrievalController.ts:48`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/retrieval/ActiveRetrievalController.ts#L48)

**Usage**

```ts
interface RetrievalRound
```

Per-round trace for debugging / introspection.

## Import

```ts
import type { RetrievalRound } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RetrievalRound
```

## Public Members

<a id="member-query"></a>
- `query: string` — *Unverified: no doc comment*
<a id="member-results"></a>
- `results: SearchResult[]` — *Unverified: no doc comment*
<a id="member-coverage"></a>
- `coverage: number` — Coverage score in [0, 1] — average top-result score, capped.
<a id="member-expansiontokens"></a>
- `expansionTokens: string[]` — Tokens added by `QueryRewriter`. Empty on the first round.

## See Also

[`ActiveRetrievalConfig`](ActiveRetrievalConfig.md) · [`ActiveRetrievalController`](ActiveRetrievalController.md) · [`AdaptiveResult`](AdaptiveResult.md) · [`RetrievalContext`](RetrievalContext.md) · [`RetrievalDecision`](RetrievalDecision.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/retrieval/ActiveRetrievalController.ts#L48`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/retrieval/ActiveRetrievalController.ts#L48)

<!-- END GENERATED -->
