[MemoryJS Reference](../../index.md) / [types](index.md) / QueryAnalysis

# QueryAnalysis

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2569`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2569)

**Usage**

```ts
interface QueryAnalysis
```

Result of analyzing a search query.

## Import

```ts
import type { QueryAnalysis } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface QueryAnalysis
```

## Public Members

<a id="member-query"></a>
- `query: string` — Original query text
<a id="member-entities"></a>
- `entities: ExtractedEntity[]` — Extracted entities (combined persons, locations, organizations)
<a id="member-persons"></a>
- `persons: string[]` — Extracted person names
<a id="member-locations"></a>
- `locations: string[]` — Extracted location names
<a id="member-organizations"></a>
- `organizations: string[]` — Extracted organization names
<a id="member-temporalrange"></a>
- `temporalRange: TemporalRange | null` — Temporal range if detected
<a id="member-questiontype"></a>
- `questionType: "aggregation" | "comparative" | "conceptual" | "factual" | "multi-hop" | "temporal"` — Type of question
<a id="member-complexity"></a>
- `complexity: "high" | "low" | "medium"` — Query complexity level
<a id="member-confidence"></a>
- `confidence: number` — Confidence in the analysis (0-1)
<a id="member-requiredinfotypes"></a>
- `requiredInfoTypes: string[]` — Types of information being requested
<a id="member-subqueries"></a>
- `subQueries?: string[]` — Decomposed sub-queries for multi-hop

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2569`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2569)

<!-- END GENERATED -->
