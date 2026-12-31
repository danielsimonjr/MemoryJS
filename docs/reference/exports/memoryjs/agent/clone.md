[MemoryJS Reference](../../index.md) / [agent](index.md) / clone

# clone

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/knowledge/knowledgeDigest.ts:67`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeDigest.ts#L67)

**Usage**

```ts
clone(value)
```

Deep copy of a JSON-compatible value (records hold no Dates or functions).

## Import

```ts
import { clone } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function clone<T>(value: T): T
```

## See Also

[`assertBudgetTokens`](assertBudgetTokens.md) · [`canonicalKnowledgeJson`](canonicalKnowledgeJson.md) · [`compareIds`](compareIds.md) · [`diffSnapshots`](diffSnapshots.md) · [`digestOf`](digestOf.md) · [`fitInOrder`](fitInOrder.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/knowledgeDigest.ts#L67`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeDigest.ts#L67)

<!-- END GENERATED -->
