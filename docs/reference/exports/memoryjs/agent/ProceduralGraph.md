[MemoryJS Reference](../../index.md) / [agent](index.md) / ProceduralGraph

# ProceduralGraph

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraph.ts:26`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraph.ts#L26)

**Usage**

```ts
new ProceduralGraph(snapshot)
```

Immutable, indexed view of one Procedural Graph snapshot.

## Import

```ts
import { ProceduralGraph } from '@danielsimonjr/memoryjs';
```

## Details

- Holds the snapshot, its digest, and node and edge indexes. The class does not validate the snapshot; use `validateSnapshot` for that.

### TypeScript signatures

```ts
class ProceduralGraph
new ProceduralGraph(snapshot: PGSnapshot): ProceduralGraph
```

## Public Members

<a id="member-static-fromsnapshot"></a>
- `static fromSnapshot(snapshot: PGSnapshot): ProceduralGraph` — Deep-freezes a copy. Does not validate.
<a id="member-static-fromownedsnapshot"></a>
- `static fromOwnedSnapshot(snapshot: PGSnapshot): ProceduralGraph` — Wrap a snapshot the caller has just built and will never touch again. Skips the defensive `structuredClone` (the snapshot is still deep-frozen). Only for internal producers such as `withEdits` and `applyCyclePolicy`.
<a id="member-snapshot"></a>
- `readonly snapshot: PGSnapshot` — *Unverified: no doc comment*
<a id="member-digest"></a>
- `readonly digest: string` — *Unverified: no doc comment*
<a id="member-hasnode"></a>
- `hasNode(id: string): boolean` — *Unverified: no doc comment*
<a id="member-getnode"></a>
- `getNode(id: string): PGNode | undefined` — *Unverified: no doc comment*
<a id="member-outgoing"></a>
- `outgoing(id: string): readonly PGEdge[]` — Outgoing edges, sorted by `(target, relation)`.
<a id="member-incoming"></a>
- `incoming(id: string): readonly PGEdge[]` — *Unverified: no doc comment*
<a id="member-terminals"></a>
- `terminals(): readonly string[]` — Zero out-degree node ids, sorted.
<a id="member-locate"></a>
- `locate(lastAction: string | undefined, opts?: { allowActionBinding?: boolean; }): PGLocalization` — PG-03 localization. `undefined` lastAction → entry node. Exact id match first; optional `actionName` binding; hops stay empty (filled by `neighborhood`).
<a id="member-neighborhood"></a>
- `neighborhood(nodeId: string, hops: number): PGLocalization['hops']` — Outgoing BFS by hop. An edge appears in the first hop that reaches it. A visited-edge set bounds cycles.
<a id="member-reachesterminal"></a>
- `reachesTerminal(): { ok: true; } | { ok: false; unreachable: string[]; }` — Every node must have a directed path to some zero-outdegree terminal (PG-08).
<a id="member-findcycleclosingedges"></a>
- `findCycleClosingEdges(): PGEdge[]` — Cycle-closing back edges. DFS from `entryNodeId`, then remaining nodes in sorted id order. Back edges are recorded in discovery order. Iterative (explicit stack) so a `PG_LIMITS.maxNodes`-long chain cannot overflow the call stack.
<a id="member-withedits"></a>
- `withEdits(edits: PGEditSet): { graph: ProceduralGraph; diagnostics: PGDiagnostic[]; }` — Apply feature-plan 9.5 steps 1–4 only (no cycle policy, no validation). Revision identifiers are left unchanged.

## See Also

[`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md) · [`AccountantState`](AccountantState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraph.ts#L26`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraph.ts#L26)

<!-- END GENERATED -->
