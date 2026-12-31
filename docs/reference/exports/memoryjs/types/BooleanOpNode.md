[MemoryJS Reference](../../index.md) / [types](index.md) / BooleanOpNode

# BooleanOpNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/search.ts:215`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/search.ts#L215)

**Usage**

```ts
interface BooleanOpNode
```

A boolean operator node in the query parser. Note: Different from BooleanQueryNode in types.ts which is for AST representation.

## Import

```ts
import type { BooleanOpNode } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface BooleanOpNode
```

## Public Members

<a id="member-type"></a>
- `type: "boolean"` — *Unverified: no doc comment*
<a id="member-operator"></a>
- `operator: "AND" | "OR" | "NOT"` — *Unverified: no doc comment*
<a id="member-operands"></a>
- `operands: QueryNode[]` — *Unverified: no doc comment*

## See Also

[`EvidenceLayer`](EvidenceLayer.md) · [`EvidencePath`](EvidencePath.md) · [`EvidencePathOptions`](EvidencePathOptions.md) · [`EvidencePathRelation`](EvidencePathRelation.md) · [`ExplainedSearchResult`](ExplainedSearchResult.md) · [`FieldNode`](FieldNode.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/search.ts#L215`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/search.ts#L215)

<!-- END GENERATED -->
