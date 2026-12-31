[MemoryJS Reference](../../index.md) / [types](index.md) / QueryTraceBuilder

# QueryTraceBuilder

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/types/search.ts:280`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/search.ts#L280)

**Usage**

```ts
new QueryTraceBuilder(queryId, queryText, queryType)
```

Builder for creating QueryTrace objects.

## Import

```ts
import { QueryTraceBuilder } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class QueryTraceBuilder
new QueryTraceBuilder(queryId: string, queryText: string, queryType: QueryTrace['queryType']): QueryTraceBuilder
```

## Public Members

<a id="member-startstage"></a>
- `startStage(_name: string): QueryTraceBuilder` — Start timing a stage.
<a id="member-endstage"></a>
- `endStage(name: string, metadata?: Record<string, unknown>): QueryTraceBuilder` — End timing the current stage and record it.
<a id="member-addstage"></a>
- `addStage(name: string, durationMs: number, metadata?: Record<string, unknown>): QueryTraceBuilder` — Add a completed stage with known duration.
<a id="member-complete"></a>
- `complete(resultCount: number, metadata?: Record<string, unknown>): QueryTrace` — Complete the trace and return the final QueryTrace.

## See Also

[`BooleanOpNode`](BooleanOpNode.md) · [`EvidenceLayer`](EvidenceLayer.md) · [`EvidencePath`](EvidencePath.md) · [`EvidencePathOptions`](EvidencePathOptions.md) · [`EvidencePathRelation`](EvidencePathRelation.md) · [`ExplainedSearchResult`](ExplainedSearchResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/search.ts#L280`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/search.ts#L280)

<!-- END GENERATED -->
