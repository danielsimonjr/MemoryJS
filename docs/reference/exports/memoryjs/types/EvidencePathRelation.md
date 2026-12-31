[MemoryJS Reference](../../index.md) / [types](index.md) / EvidencePathRelation

# EvidencePathRelation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/search.ts:234`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/search.ts#L234)

**Usage**

```ts
interface EvidencePathRelation
```

A single relation hop inside an evidence path.

## Import

```ts
import type { EvidencePathRelation } from '@danielsimonjr/memoryjs';
```

## Details

- Relations retain their stored direction; consecutive path nodes are connected by the relation in either direction (traversal is undirected).

### TypeScript signatures

```ts
interface EvidencePathRelation
```

## Public Members

<a id="member-from"></a>
- `from: string` — Source entity name (as stored on the relation)
<a id="member-to"></a>
- `to: string` — Target entity name (as stored on the relation)
<a id="member-relationtype"></a>
- `relationType: string` — Relation type

## See Also

[`BooleanOpNode`](BooleanOpNode.md) · [`EvidenceLayer`](EvidenceLayer.md) · [`EvidencePath`](EvidencePath.md) · [`EvidencePathOptions`](EvidencePathOptions.md) · [`ExplainedSearchResult`](ExplainedSearchResult.md) · [`FieldNode`](FieldNode.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/search.ts#L234`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/search.ts#L234)

<!-- END GENERATED -->
