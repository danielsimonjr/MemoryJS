[MemoryJS Reference](../../index.md) / [types](index.md) / PGDiagnostic

# PGDiagnostic

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/proceduralGraph.ts:97`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/proceduralGraph.ts#L97)

**Usage**

```ts
interface PGDiagnostic
```

One validation finding, with its severity, code and the graph element it refers to.

## Import

```ts
import type { PGDiagnostic } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface PGDiagnostic
```

## Public Members

<a id="member-severity"></a>
- `severity: "info" | "error" | "warning"` — *Unverified: no doc comment*
<a id="member-code"></a>
- `code: string` — *Unverified: no doc comment*
<a id="member-message"></a>
- `message: string` — *Unverified: no doc comment*
<a id="member-nodeid"></a>
- `nodeId?: string` — *Unverified: no doc comment*
<a id="member-edge"></a>
- `edge?: { source: string; target: string; relation?: string; }` — *Unverified: no doc comment*
<a id="member-editindex"></a>
- `editIndex?: number` — *Unverified: no doc comment*

## See Also

[`PG_BUILT_IN_RELATIONS`](PG_BUILT_IN_RELATIONS.md) · [`PGBuiltInRelation`](PGBuiltInRelation.md) · [`PGConstructionMode`](PGConstructionMode.md) · [`PGCyclePolicy`](PGCyclePolicy.md) · [`PGEdge`](PGEdge.md) · [`PGEditSet`](PGEditSet.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/proceduralGraph.ts#L97`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/proceduralGraph.ts#L97)

<!-- END GENERATED -->
