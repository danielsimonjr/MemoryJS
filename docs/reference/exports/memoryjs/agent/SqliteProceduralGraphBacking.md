[MemoryJS Reference](../../index.md) / [agent](index.md) / SqliteProceduralGraphBacking

# SqliteProceduralGraphBacking

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/backing/SqliteProceduralGraphBacking.ts:83`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/backing/SqliteProceduralGraphBacking.ts#L83)

**Usage**

```ts
new SqliteProceduralGraphBacking(db)
```

Procedural Graph backing that stores state in dedicated `pg_*` SQLite tables.

## Import

```ts
import { SqliteProceduralGraphBacking } from '@danielsimonjr/memoryjs';
```

## Details

- Create an instance with `open`. A retained-revision commit runs in one transaction.

### TypeScript signatures

```ts
class SqliteProceduralGraphBacking
new SqliteProceduralGraphBacking(db: AdaptedDatabase): SqliteProceduralGraphBacking
```

## Public Members

<a id="member-static-open"></a>
- `static open(dbPath: string): Promise<SqliteProceduralGraphBacking>` — *Unverified: no doc comment*
<a id="member-kind"></a>
- `readonly kind: "sqlite"` — *Unverified: no doc comment*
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
- Source [`src/agent/procedural/graph/backing/SqliteProceduralGraphBacking.ts#L83`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/backing/SqliteProceduralGraphBacking.ts#L83)

<!-- END GENERATED -->
