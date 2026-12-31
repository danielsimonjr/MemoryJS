[MemoryJS Reference](../../index.md) / [agent](index.md) / ProceduralGraphManager

# ProceduralGraphManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphManager.ts:100`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphManager.ts#L100)

**Usage**

```ts
new ProceduralGraphManager(config)
```

Public entry point to create, read, guide, evolve and import Procedural Graphs.

## Import

```ts
import { ProceduralGraphManager } from '@danielsimonjr/memoryjs';
```

## Details

- Checks the policy before each operation. Returns expected validation and policy failures as result values, not as exceptions.

### TypeScript signatures

```ts
class ProceduralGraphManager
new ProceduralGraphManager(config: ProceduralGraphManagerConfig): ProceduralGraphManager
```

## Public Members

<a id="member-creategraph"></a>
- `createGraph(input: { graphId: string; nodes: PGNode[]; edges: PGEdge[]; entryNodeId?: string; relationVocabulary?: string[]; cyclePolicy?: PGCyclePolicy; toolCatalog?: string[]; }): Promise<{ ok: true; head: PGHead; diagnostics: PGDiagnostic[]; } | { ok: false; diagnostics: PGDiagnostic[]; }>` — *Unverified: no doc comment*
<a id="member-createskeleton"></a>
- `createSkeleton(input: { graphId: string; toolCatalog?: string[]; cyclePolicy?: PGCyclePolicy; }): Promise<{ ok: true; head: PGHead; diagnostics: PGDiagnostic[]; } | { ok: false; diagnostics: PGDiagnostic[]; }>` — *Unverified: no doc comment*
<a id="member-getgraph"></a>
- `getGraph(graphId: string, revisionId?: string): Promise<ProceduralGraph | undefined>` — *Unverified: no doc comment*
<a id="member-opensession"></a>
- `openSession(graphId: string, options: PGSessionOptions & { revisionId?: string; }): Promise<ProceduralGraphSession | undefined>` — *Unverified: no doc comment*
<a id="member-preparecandidate"></a>
- `prepareCandidate(graphId: string, edits: PGEditSet, options?: { cyclePolicy?: PGCyclePolicy; enforceToolCatalog?: boolean; toolCatalog?: string[]; staticMode?: boolean; }): Promise<ReturnType<typeof prepareCandidate>>` — *Unverified: no doc comment*
<a id="member-evolve"></a>
- `evolve(options: PGEvolutionOptions, deps: PGEvolutionDependencies): Promise<PGEvolutionResult>` — *Unverified: no doc comment*
<a id="member-listrevisions"></a>
- `listRevisions(graphId: string, page?: { offset?: number; limit?: number; }): ReturnType<IProceduralGraphBacking['listRevisions']>` — *Unverified: no doc comment*
<a id="member-listrejections"></a>
- `listRejections(graphId: string, page?: { offset?: number; limit?: number; }): Promise<{ items: Array<Omit<PGRejectionRecord, 'trajectoryRefs'> & { trajectoryRefs?: undefined; }>; total: number; }>` — *Unverified: no doc comment*
<a id="member-rollback"></a>
- `rollback(graphId: string, revisionId: string, expectedHeadVersion: number): Promise<PGCommitResult | { status: 'not-found'; }>` — *Unverified: no doc comment*
<a id="member-stats"></a>
- `stats(graphId: string): Promise<PGGraphStats | undefined>` — Operational snapshot for health/diagnostics (feature plan 14): head identity, graph size, last validation fingerprint, and revision / rejection counts. Never includes prompt or trace bodies.
<a id="member-exportgraph"></a>
- `exportGraph(graphId: string, revisionId?: string): Promise<string | undefined>` — *Unverified: no doc comment*
<a id="member-importgraph"></a>
- `importGraph(document: string, options?: { graphId?: string; toolCatalog?: string[]; enforceToolCatalog?: boolean; }): Promise<{ ok: true; head: PGHead; diagnostics: PGDiagnostic[]; } | { ok: false; diagnostics: PGDiagnostic[]; }>` — *Unverified: no doc comment*
<a id="member-dispose"></a>
- `dispose(): Promise<void>` — *Unverified: no doc comment*

## See Also

[`PGGraphStats`](PGGraphStats.md) · [`PGPolicy`](PGPolicy.md) · [`ProceduralGraphManagerConfig`](ProceduralGraphManagerConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphManager.ts#L100`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphManager.ts#L100)

<!-- END GENERATED -->
