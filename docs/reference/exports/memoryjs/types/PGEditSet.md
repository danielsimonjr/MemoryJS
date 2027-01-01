[MemoryJS Reference](../../index.md) / [types](index.md) / PGEditSet

# PGEditSet

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/proceduralGraph.ts:72`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L72)

**Usage**

```ts
interface PGEditSet
```

Paper's four edit arrays (PG-06).

## Import

```ts
import type { PGEditSet } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PGEditSet
```

## Public Members

<a id="member-add-nodes"></a>
- `add_nodes: PGNode[]` — *Unverified: no doc comment*
<a id="member-delete-nodes"></a>
- `delete_nodes: string[]` — *Unverified: no doc comment*
<a id="member-add-edges"></a>
- `add_edges: PGEdge[]` — *Unverified: no doc comment*
<a id="member-delete-edges"></a>
- `delete_edges: { source: string; target: string; }[]` — *Unverified: no doc comment*

## See Also

[`PG_BUILT_IN_RELATIONS`](PG_BUILT_IN_RELATIONS.md) · [`PGBuiltInRelation`](PGBuiltInRelation.md) · [`PGConstructionMode`](PGConstructionMode.md) · [`PGCyclePolicy`](PGCyclePolicy.md) · [`PGDiagnostic`](PGDiagnostic.md) · [`PGEdge`](PGEdge.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/proceduralGraph.ts#L72`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L72)

<!-- END GENERATED -->
