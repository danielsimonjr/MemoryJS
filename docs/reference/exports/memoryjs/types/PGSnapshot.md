[MemoryJS Reference](../../index.md) / [types](index.md) / PGSnapshot

# PGSnapshot

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/proceduralGraph.ts:58`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L58)

**Usage**

```ts
interface PGSnapshot
```

An immutable revision of a procedural graph, with its nodes, edges and validation settings.

## Import

```ts
import type { PGSnapshot } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PGSnapshot
```

## Public Members

<a id="member-schemaversion"></a>
- `schemaVersion: 1` — *Unverified: no doc comment*
<a id="member-graphid"></a>
- `graphId: string` — *Unverified: no doc comment*
<a id="member-revisionid"></a>
- `revisionId: string` — *Unverified: no doc comment*
<a id="member-parentrevisionid"></a>
- `parentRevisionId?: string` — *Unverified: no doc comment*
<a id="member-entrynodeid"></a>
- `entryNodeId: string` — *Unverified: no doc comment*
<a id="member-relationvocabulary"></a>
- `relationVocabulary: readonly string[]` — *Unverified: no doc comment*
<a id="member-cyclepolicy"></a>
- `cyclePolicy: PGCyclePolicy` — *Unverified: no doc comment*
<a id="member-toolcataloghash"></a>
- `toolCatalogHash: string` — *Unverified: no doc comment*
<a id="member-nodes"></a>
- `nodes: readonly PGNode[]` — *Unverified: no doc comment*
<a id="member-edges"></a>
- `edges: readonly PGEdge[]` — *Unverified: no doc comment*

## See Also

[`PG_BUILT_IN_RELATIONS`](PG_BUILT_IN_RELATIONS.md) · [`PGBuiltInRelation`](PGBuiltInRelation.md) · [`PGConstructionMode`](PGConstructionMode.md) · [`PGCyclePolicy`](PGCyclePolicy.md) · [`PGDiagnostic`](PGDiagnostic.md) · [`PGEdge`](PGEdge.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/proceduralGraph.ts#L58`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/proceduralGraph.ts#L58)

<!-- END GENERATED -->
