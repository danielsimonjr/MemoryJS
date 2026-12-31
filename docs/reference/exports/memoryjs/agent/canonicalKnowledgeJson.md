[MemoryJS Reference](../../index.md) / [agent](index.md) / canonicalKnowledgeJson

# canonicalKnowledgeJson

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/knowledge/knowledgeDigest.ts:60`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeDigest.ts#L60)

**Usage**

```ts
canonicalKnowledgeJson(value)
```

Canonical JSON string of `value` (sorted keys, id-sorted record arrays). Two values that differ only in key order or record order serialise identically.

## Import

```ts
import { canonicalKnowledgeJson } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function canonicalKnowledgeJson(value: unknown): string
```

## See Also

[`assertBudgetTokens`](assertBudgetTokens.md) · [`clone`](clone.md) · [`compareIds`](compareIds.md) · [`diffSnapshots`](diffSnapshots.md) · [`digestOf`](digestOf.md) · [`fitInOrder`](fitInOrder.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/knowledgeDigest.ts#L60`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/knowledgeDigest.ts#L60)

<!-- END GENERATED -->
