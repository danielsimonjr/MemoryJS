[MemoryJS Reference](../../index.md) / [types](index.md) / EvidencePath

# EvidencePath

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/search.ts:254`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/search.ts#L254)

**Usage**

```ts
interface EvidencePath
```

A traceable graph path from a query-matched anchor entity to a result entity — the "why" behind a search hit (R2).

## Import

```ts
import type { EvidencePath } from '@danielsimonjr/memoryjs';
```

## Details

- Invariants: - `nodes[0] === anchor` and `nodes[nodes.length - 1]` is the result entity - `relations.length === nodes.length - 1`; `relations[i]` connects   `nodes[i]` and `nodes[i + 1]` (in either stored direction) - A result that is itself an anchor yields a trivial single-node path   with an empty `relations` array

## TypeScript Signatures

```ts
interface EvidencePath
```

## Public Members

<a id="member-nodes"></a>
- `nodes: string[]` — Entity names along the path, anchor first, result last
<a id="member-relations"></a>
- `relations: EvidencePathRelation[]` — Relation hops connecting consecutive nodes
<a id="member-anchor"></a>
- `anchor: string` — The anchor entity (direct query match) this path starts from
<a id="member-vialayer"></a>
- `viaLayer: EvidenceLayer` — Search layer through which the anchor matched the query

## See Also

[`BooleanOpNode`](BooleanOpNode.md) · [`EvidenceLayer`](EvidenceLayer.md) · [`EvidencePathOptions`](EvidencePathOptions.md) · [`EvidencePathRelation`](EvidencePathRelation.md) · [`ExplainedSearchResult`](ExplainedSearchResult.md) · [`FieldNode`](FieldNode.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/search.ts#L254`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/search.ts#L254)

<!-- END GENERATED -->
