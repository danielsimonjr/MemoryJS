[MemoryJS Reference](../../index.md) / [agent](index.md) / IProceduralGraphBacking

# IProceduralGraphBacking

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/backing/IProceduralGraphBacking.ts:42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/backing/IProceduralGraphBacking.ts#L42)

**Usage**

```ts
interface IProceduralGraphBacking
```

Storage contract for Procedural Graphs.

## Import

```ts
import type { IProceduralGraphBacking } from '@danielsimonjr/memoryjs';
```

## Details

- Stores revisions, heads, evaluations, rejections and round records. Head changes use optimistic concurrency on the head version.

### TypeScript signatures

```ts
interface IProceduralGraphBacking
```

## Public Members

<a id="member-kind"></a>
- `readonly kind: "jsonl" | "memory" | "sqlite"` — *Unverified: no doc comment*
<a id="member-creategraph"></a>
- `createGraph(revision: PGSnapshot): Promise<PGHead>` — *Unverified: no doc comment*
<a id="member-loadhead"></a>
- `loadHead(graphId: string): Promise<PGHead | undefined>` — *Unverified: no doc comment*
<a id="member-loadrevision"></a>
- `loadRevision(graphId: string, revisionId: string): Promise<PGSnapshot | undefined>` — *Unverified: no doc comment*
<a id="member-listrevisions"></a>
- `listRevisions(graphId: string, page: { offset: number; limit: number; }): Promise<{ items: Array<{ revisionId: string; parentRevisionId?: string; graphDigest: string; createdAt: string; }>; total: number; }>` — *Unverified: no doc comment*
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
- `listRejections(graphId: string, page: { offset: number; limit: number; }): Promise<{ items: PGRejectionRecord[]; total: number; }>` — *Unverified: no doc comment*
<a id="member-appendround"></a>
- `appendRound(graphId: string, round: PGRoundRecord): Promise<void>` — *Unverified: no doc comment*
<a id="member-close"></a>
- `close(): Promise<void>` — *Unverified: no doc comment*

## See Also

[`createProceduralGraphBacking`](createProceduralGraphBacking.md) · [`PGCommitInput`](PGCommitInput.md) · [`PGCommitResult`](PGCommitResult.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/backing/IProceduralGraphBacking.ts#L42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/backing/IProceduralGraphBacking.ts#L42)

<!-- END GENERATED -->
