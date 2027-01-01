[MemoryJS Reference](../../index.md) / [agent](index.md) / ProceduralGraphSession

# ProceduralGraphSession

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphSession.ts:73`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphSession.ts#L73)

**Usage**

```ts
new ProceduralGraphSession(graph, options, ids?)
```

Guidance session pinned to one frozen graph revision.

## Import

```ts
import { ProceduralGraphSession } from '@danielsimonjr/memoryjs';
```

## Details

- Records the action and observation trace, locates the active node, and generates guidance. Recording a step never changes the graph.

### TypeScript signatures

```ts
class ProceduralGraphSession
new ProceduralGraphSession(graph: ProceduralGraph, options: PGSessionOptions, ids?: { sessionId?: string; }): ProceduralGraphSession
```

## Public Members

<a id="member-sessionid"></a>
- `readonly sessionId: string` — *Unverified: no doc comment*
<a id="member-graph"></a>
- `readonly graph: ProceduralGraph` — *Unverified: no doc comment*
<a id="member-revisionid"></a>
- `readonly revisionId: string` — *Unverified: no doc comment*
<a id="member-graphdigest"></a>
- `readonly graphDigest: string` — *Unverified: no doc comment*
<a id="member-recordstep"></a>
- `recordStep(step: PGTraceStep): void` — Appends a host-recorded step. Never mutates the pinned graph.
<a id="member-trace"></a>
- `trace: readonly PGTraceStep[]` — *Unverified: no doc comment*
<a id="member-guidance"></a>
- `guidance(query: string): Promise<PGGuidanceResult>` — *Unverified: no doc comment*
<a id="member-totrajectory"></a>
- `toTrajectory(taskId: string, score: number): PGTrajectory` — *Unverified: no doc comment*

## See Also

[`PGSessionOptions`](PGSessionOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphSession.ts#L73`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphSession.ts#L73)

<!-- END GENERATED -->
