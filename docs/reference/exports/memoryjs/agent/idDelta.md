[MemoryJS Reference](../../index.md) / [agent](index.md) / idDelta

# idDelta

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/knowledge/knowledgeDigest.ts:174`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/knowledgeDigest.ts#L174)

**Usage**

```ts
idDelta(from, to)
```

Ids in `to` but not `from` (`added`) and in `from` but not `to` (`removed`).

## Import

```ts
import { idDelta } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function idDelta(from: readonly string[], to: readonly string[]): IdDelta
```

## See Also

[`assertBudgetTokens`](assertBudgetTokens.md) · [`canonicalKnowledgeJson`](canonicalKnowledgeJson.md) · [`clone`](clone.md) · [`compareIds`](compareIds.md) · [`diffSnapshots`](diffSnapshots.md) · [`digestOf`](digestOf.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/knowledgeDigest.ts#L174`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/knowledgeDigest.ts#L174)

<!-- END GENERATED -->
