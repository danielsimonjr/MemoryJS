[MemoryJS Reference](../../index.md) / [agent](index.md) / fitInOrder

# fitInOrder

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/knowledge/knowledgeDigest.ts:106`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeDigest.ts#L106)

**Usage**

```ts
fitInOrder(items, render, budgetTokens, multiplier)
```

Keep the longest prefix of `items` whose rendering stays within the budget. Stops at the first item that would overflow, so earlier items (higher priority) are never displaced by later ones.

## Import

```ts
import { fitInOrder } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** items - Candidates in priority order.
- **Param:** render - Renders a candidate prefix to the text that is measured.
- **Param:** budgetTokens - Maximum estimated tokens.
- **Param:** multiplier - Tokens per word, passed to `estimateTokensFromText`.
- **Returns:** The kept prefix (a fresh array).

### TypeScript signatures

```ts
function fitInOrder<T>(items: readonly T[], render: (kept: readonly T[]) => string, budgetTokens: number, multiplier: number): T[]
```

## See Also

[`assertBudgetTokens`](assertBudgetTokens.md) · [`canonicalKnowledgeJson`](canonicalKnowledgeJson.md) · [`clone`](clone.md) · [`compareIds`](compareIds.md) · [`diffSnapshots`](diffSnapshots.md) · [`digestOf`](digestOf.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/knowledgeDigest.ts#L106`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeDigest.ts#L106)

<!-- END GENERATED -->
