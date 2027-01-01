[MemoryJS Reference](../../index.md) / [agent](index.md) / InMemoryProceduralGraphBacking

# InMemoryProceduralGraphBacking

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/backing/InMemoryProceduralGraphBacking.ts:13`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/backing/InMemoryProceduralGraphBacking.ts#L13)

**Usage**

```ts
new InMemoryProceduralGraphBacking()
```

Procedural Graph backing that keeps all state in memory. The state is lost when the process exits.

## Import

```ts
import { InMemoryProceduralGraphBacking } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class InMemoryProceduralGraphBacking
new InMemoryProceduralGraphBacking(): InMemoryProceduralGraphBacking
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "memory"` — *Unverified: no doc comment*
<a id="member-creategraph"></a>
- `createGraph(revision: PGSnapshot): Promise<PGHead>` — *Unverified: no doc comment*
<a id="member-loadhead"></a>
- `loadHead(graphId: string): Promise<PGHead | undefined>` — *Unverified: no doc comment*
<a id="member-loadrevision"></a>
- `loadRevision(graphId: string, revisionId: string): Promise<PGSnapshot | undefined>` — *Unverified: no doc comment*
<a id="member-listrevisions"></a>
- `listRevisions(graphId: string, page: { offset: number; limit: number; }): ReturnType<IProceduralGraphBacking['listRevisions']>` — *Unverified: no doc comment*
<a id="member-commitretainedrevision"></a>
- `commitRetainedRevision(input: PGCommitInput): Promise<PGCommitResult>` — *Unverified: no doc comment*
<a id="member-sethead"></a>
- `setHead(graphId: string, revisionId: string, expectedHeadVersion: number, round: PGRoundRecord): Promise<PGCommitResult>` — *Unverified: no doc comment*
<a id="member-saveevaluation"></a>
- `saveEvaluation(graphId: string, revisionId: string, report: PGEvaluationReport): Promise<void>` — *Unverified: no doc comment*
<a id="member-loadevaluation"></a>
- `loadEvaluation(graphId: string, revisionId: string, fingerprint: string): Promise<PGEvaluationReport | undefined>` — *Unverified: no doc comment*
<a id="member-appendrejection"></a>
- `appendRejection(record: PGRejectionRecord): Promise<void>` — *Unverified: no doc comment*
<a id="member-listrejections"></a>
- `listRejections(graphId: string, page: { offset: number; limit: number; }): ReturnType<IProceduralGraphBacking['listRejections']>` — *Unverified: no doc comment*
<a id="member-appendround"></a>
- `appendRound(graphId: string, round: PGRoundRecord): Promise<void>` — *Unverified: no doc comment*
<a id="member-close"></a>
- `close(): Promise<void>` — *Unverified: no doc comment*

## See Also

[`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md) · [`AccountantState`](AccountantState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/backing/InMemoryProceduralGraphBacking.ts#L13`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/backing/InMemoryProceduralGraphBacking.ts#L13)

<!-- END GENERATED -->
