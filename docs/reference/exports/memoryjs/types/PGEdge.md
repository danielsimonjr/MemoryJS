[MemoryJS Reference](../../index.md) / [types](index.md) / PGEdge

# PGEdge

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/proceduralGraph.ts:41`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/proceduralGraph.ts#L41)

**Usage**

```ts
interface PGEdge
```

A directed, labelled edge between two procedural graph nodes.

## Import

```ts
import type { PGEdge } from '@danielsimonjr/memoryjs';
```

## Details

- `condition`, `guidance` and `pitfalls` hold optional free text. A null value means the edge has no such text.

## TypeScript Signatures

```ts
interface PGEdge
```

## Public Members

<a id="member-source"></a>
- `source: string` — *Unverified: no doc comment*
<a id="member-relation"></a>
- `relation: string` — *Unverified: no doc comment*
<a id="member-target"></a>
- `target: string` — *Unverified: no doc comment*
<a id="member-condition"></a>
- `condition: string` — *Unverified: no doc comment*
<a id="member-guidance"></a>
- `guidance: string` — *Unverified: no doc comment*
<a id="member-pitfalls"></a>
- `pitfalls: string` — *Unverified: no doc comment*

## See Also

[`PG_BUILT_IN_RELATIONS`](PG_BUILT_IN_RELATIONS.md) · [`PGBuiltInRelation`](PGBuiltInRelation.md) · [`PGConstructionMode`](PGConstructionMode.md) · [`PGCyclePolicy`](PGCyclePolicy.md) · [`PGDiagnostic`](PGDiagnostic.md) · [`PGEditSet`](PGEditSet.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/proceduralGraph.ts#L41`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/proceduralGraph.ts#L41)

<!-- END GENERATED -->
