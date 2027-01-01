[MemoryJS Reference](../../index.md) / [types](index.md) / BooleanOpNode

# BooleanOpNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/search.ts:215`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/search.ts#L215)

**Usage**

```ts
interface BooleanOpNode
```

A boolean operator node in the query parser. Note: Different from BooleanQueryNode in types.ts which is for AST representation.

## Import

```ts
import type { BooleanOpNode } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface BooleanOpNode
```

## Public Members

<a id="member-type"></a>
- `type: "boolean"` — *Unverified: no doc comment*
<a id="member-operator"></a>
- `operator: "AND" | "NOT" | "OR"` — *Unverified: no doc comment*
<a id="member-operands"></a>
- `operands: QueryNode[]` — *Unverified: no doc comment*

## See Also

[`EvidenceLayer`](EvidenceLayer.md) · [`EvidencePath`](EvidencePath.md) · [`EvidencePathOptions`](EvidencePathOptions.md) · [`EvidencePathRelation`](EvidencePathRelation.md) · [`ExplainedSearchResult`](ExplainedSearchResult.md) · [`FieldNode`](FieldNode.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/search.ts#L215`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/search.ts#L215)

<!-- END GENERATED -->
