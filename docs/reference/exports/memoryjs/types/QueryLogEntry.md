[MemoryJS Reference](../../index.md) / [types](index.md) / QueryLogEntry

# QueryLogEntry

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/search.ts:20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/search.ts#L20)

**Usage**

```ts
interface QueryLogEntry
```

Entry in the query log.

## Import

```ts
import type { QueryLogEntry } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface QueryLogEntry
```

## Public Members

<a id="member-timestamp"></a>
- `timestamp: string` — ISO 8601 timestamp
<a id="member-queryid"></a>
- `queryId: string` — Unique identifier for the query
<a id="member-level"></a>
- `level: LogLevel` — Log level
<a id="member-event"></a>
- `event: string` — Event name
<a id="member-querytext"></a>
- `queryText?: string` — Original query text
<a id="member-querytype"></a>
- `queryType?: string` — Type of search performed
<a id="member-duration"></a>
- `duration?: number` — Duration in milliseconds
<a id="member-resultcount"></a>
- `resultCount?: number` — Number of results
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — Additional metadata

## See Also

[`BooleanOpNode`](BooleanOpNode.md) · [`EvidenceLayer`](EvidenceLayer.md) · [`EvidencePath`](EvidencePath.md) · [`EvidencePathOptions`](EvidencePathOptions.md) · [`EvidencePathRelation`](EvidencePathRelation.md) · [`ExplainedSearchResult`](ExplainedSearchResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/search.ts#L20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/search.ts#L20)

<!-- END GENERATED -->
