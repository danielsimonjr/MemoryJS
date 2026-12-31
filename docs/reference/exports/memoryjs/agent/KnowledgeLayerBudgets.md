[MemoryJS Reference](../../index.md) / [agent](index.md) / KnowledgeLayerBudgets

# KnowledgeLayerBudgets

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/knowledgeContext.ts:23`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledgeContext.ts#L23)

**Usage**

```ts
interface KnowledgeLayerBudgets
```

Token budgets for {@link knowledgeLayersForWakeUp}.

## Import

```ts
import type { KnowledgeLayerBudgets } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface KnowledgeLayerBudgets
```

## Public Members

<a id="member-maxl0tokens"></a>
- `maxL0Tokens: number` — Tokens available for instructions in L0 (values ≤ 0 yield nothing).
<a id="member-maxl1tokens"></a>
- `maxL1Tokens: number` — Tokens available for skill bodies in L1 (values ≤ 0 yield nothing).
<a id="member-multiplier"></a>
- `multiplier: number` — Tokens per word, matching the caller's token estimator.

## See Also

[`KnowledgeLayers`](KnowledgeLayers.md) · [`knowledgeLayersForWakeUp`](knowledgeLayersForWakeUp.md) · [`KnowledgeRepositoryLike`](KnowledgeRepositoryLike.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledgeContext.ts#L23`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledgeContext.ts#L23)

<!-- END GENERATED -->
