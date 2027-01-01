[MemoryJS Reference](../../index.md) / [types](index.md) / QueryTrace

# QueryTrace

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/search.ts:44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/search.ts#L44)

**Usage**

```ts
interface QueryTrace
```

Complete trace of a search query execution.

## Import

```ts
import type { QueryTrace } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface QueryTrace
```

## Public Members

<a id="member-queryid"></a>
- `queryId: string` — Unique identifier for this query
<a id="member-querytext"></a>
- `queryText: string` — Original query text
<a id="member-querytype"></a>
- `queryType: "basic" | "bm25" | "boolean" | "fuzzy" | "hybrid" | "ranked" | "semantic"` — Type of search performed
<a id="member-starttime"></a>
- `startTime: string` — ISO 8601 timestamp when query started
<a id="member-endtime"></a>
- `endTime: string` — ISO 8601 timestamp when query completed
<a id="member-durationms"></a>
- `durationMs: number` — Total duration in milliseconds
<a id="member-resultcount"></a>
- `resultCount: number` — Number of results returned
<a id="member-stages"></a>
- `stages: QueryStage[]` — Breakdown of time spent in each stage
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — Additional metadata

## See Also

[`BooleanOpNode`](BooleanOpNode.md) · [`EvidenceLayer`](EvidenceLayer.md) · [`EvidencePath`](EvidencePath.md) · [`EvidencePathOptions`](EvidencePathOptions.md) · [`EvidencePathRelation`](EvidencePathRelation.md) · [`ExplainedSearchResult`](ExplainedSearchResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/search.ts#L44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/search.ts#L44)

<!-- END GENERATED -->
