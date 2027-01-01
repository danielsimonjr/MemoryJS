[MemoryJS Reference](../../index.md) / [agent](index.md) / assertBudgetTokens

# assertBudgetTokens

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/knowledge/knowledgeDigest.ts:129`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeDigest.ts#L129)

**Usage**

```ts
assertBudgetTokens(budget, where)
```

Validate a token budget.

## Import

```ts
import { assertBudgetTokens } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** budget - Requested budget.
- **Param:** where - Method name for the error message.
- **Returns:** `budget` when it is a finite number >= 0.
- **Throws:** RangeError otherwise.

### TypeScript signatures

```ts
function assertBudgetTokens(budget: number, where: string): number
```

## See Also

[`canonicalKnowledgeJson`](canonicalKnowledgeJson.md) · [`clone`](clone.md) · [`compareIds`](compareIds.md) · [`diffSnapshots`](diffSnapshots.md) · [`digestOf`](digestOf.md) · [`fitInOrder`](fitInOrder.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/knowledgeDigest.ts#L129`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeDigest.ts#L129)

<!-- END GENERATED -->
