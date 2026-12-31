[MemoryJS Reference](../../index.md) / [agent](index.md) / RetrievalDecision

# RetrievalDecision

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/retrieval/ActiveRetrievalController.ts:39`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/retrieval/ActiveRetrievalController.ts#L39)

**Usage**

```ts
interface RetrievalDecision
```

Output of `shouldRetrieve`.

## Import

```ts
import type { RetrievalDecision } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RetrievalDecision
```

## Public Members

<a id="member-retrieve"></a>
- `retrieve: boolean` — *Unverified: no doc comment*
<a id="member-estimatedcost"></a>
- `estimatedCost: number` — Estimated cost in tokens (rough — proportional to query length).
<a id="member-reason"></a>
- `reason: string` — Free-text rationale.

## See Also

[`ActiveRetrievalConfig`](ActiveRetrievalConfig.md) · [`ActiveRetrievalController`](ActiveRetrievalController.md) · [`AdaptiveResult`](AdaptiveResult.md) · [`RetrievalContext`](RetrievalContext.md) · [`RetrievalRound`](RetrievalRound.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/retrieval/ActiveRetrievalController.ts#L39`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/retrieval/ActiveRetrievalController.ts#L39)

<!-- END GENERATED -->
