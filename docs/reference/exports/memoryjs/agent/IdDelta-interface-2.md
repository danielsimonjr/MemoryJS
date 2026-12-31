[MemoryJS Reference](../../index.md) / [agent](index.md) / IdDelta

# IdDelta

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/knowledge/knowledgeDigest.ts:135`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/knowledgeDigest.ts#L135)

**Usage**

```ts
interface IdDelta
```

Added and removed identifiers between two sets (`removed` is the mirror of `added`).

## Import

```ts
import type { IdDelta } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface IdDelta
```

## Public Members

<a id="member-added"></a>
- `added: string[]` — Present in the target, absent from the source.
<a id="member-removed"></a>
- `removed: string[]` — Present in the source, absent from the target.

## See Also

[`assertBudgetTokens`](assertBudgetTokens.md) · [`canonicalKnowledgeJson`](canonicalKnowledgeJson.md) · [`clone`](clone.md) · [`compareIds`](compareIds.md) · [`diffSnapshots`](diffSnapshots.md) · [`digestOf`](digestOf.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/knowledgeDigest.ts#L135`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/knowledgeDigest.ts#L135)

<!-- END GENERATED -->
