[MemoryJS Reference](../../index.md) / [types](index.md) / PGLocalization

# PGLocalization

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/proceduralGraph.ts:229`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L229)

**Usage**

```ts
interface PGLocalization
```

Result of locating the current step in the graph, with the neighbouring edges per hop.

## Import

```ts
import type { PGLocalization } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PGLocalization
```

## Public Members

<a id="member-matched"></a>
- `matched: boolean` — *Unverified: no doc comment*
<a id="member-nodeid"></a>
- `nodeId?: string` — *Unverified: no doc comment*
<a id="member-hops"></a>
- `hops: { hop: number; edges: PGEdge[]; }[]` — *Unverified: no doc comment*
<a id="member-usedfullgraph"></a>
- `usedFullGraph: boolean` — *Unverified: no doc comment*
<a id="member-reason"></a>
- `reason?: "action-binding" | "ambiguous" | "entry" | "exact-id" | "not-found"` — *Unverified: no doc comment*

## See Also

[`PG_BUILT_IN_RELATIONS`](PG_BUILT_IN_RELATIONS.md) · [`PGBuiltInRelation`](PGBuiltInRelation.md) · [`PGConstructionMode`](PGConstructionMode.md) · [`PGCyclePolicy`](PGCyclePolicy.md) · [`PGDiagnostic`](PGDiagnostic.md) · [`PGEdge`](PGEdge.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/proceduralGraph.ts#L229`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L229)

<!-- END GENERATED -->
