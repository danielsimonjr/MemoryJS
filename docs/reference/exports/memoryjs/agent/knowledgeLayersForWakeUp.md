[MemoryJS Reference](../../index.md) / [agent](index.md) / knowledgeLayersForWakeUp

# knowledgeLayersForWakeUp

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/knowledgeContext.ts:91`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledgeContext.ts#L91)

**Usage**

```ts
knowledgeLayersForWakeUp(knowledge, taskHint, budgets)
```

Load shared instructions for L0 and matched skill bodies for L1.

## Import

```ts
import { knowledgeLayersForWakeUp } from '@danielsimonjr/memoryjs';
```

## Details

- Calls `loadForContext` once per layer with `role: 'shared'` and the layer's own budget: L0 requests only `instructions`, L1 only `skills`, so instructions never consume the skill budget and skills are matched once per wake-up. Errors are logged and yield empty layers, so wake-up never fails because of knowledge loading.
- **Param:** knowledge - Repository (or fake) exposing `loadForContext`.
- **Param:** taskHint - Task description used to match skills.
- **Param:** budgets - Token budgets and the estimator multiplier.
- **Returns:** Markdown for L0 (instructions) and L1 (skill bodies), each within its budget.

### TypeScript signatures

```ts
function knowledgeLayersForWakeUp(knowledge: KnowledgeRepositoryLike, taskHint: string, budgets: KnowledgeLayerBudgets): Promise<KnowledgeLayers>
```

## Examples

**In[1]:=**
```ts
const layers = await knowledgeLayersForWakeUp(repo, 'fix the parser', {
  maxL0Tokens: 100, maxL1Tokens: 500, multiplier: 1.3,
});
```
*Not executed during generation.*

## See Also

[`KnowledgeLayerBudgets`](KnowledgeLayerBudgets.md) · [`KnowledgeLayers`](KnowledgeLayers.md) · [`KnowledgeRepositoryLike`](KnowledgeRepositoryLike.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledgeContext.ts#L91`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledgeContext.ts#L91)

<!-- END GENERATED -->
