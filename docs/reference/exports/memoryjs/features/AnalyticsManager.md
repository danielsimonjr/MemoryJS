[MemoryJS Reference](../../index.md) / [features](index.md) / AnalyticsManager

# AnalyticsManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/AnalyticsManager.ts:16`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/AnalyticsManager.ts#L16)

**Usage**

```ts
new AnalyticsManager(storage)
```

Manages analytics operations for the knowledge graph.

## Import

```ts
import { AnalyticsManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class AnalyticsManager
new AnalyticsManager(storage: GraphStorage): AnalyticsManager
```

## Public Members

<a id="member-validategraph"></a>
- `validateGraph(): Promise<ValidationReport>` — Validate the knowledge graph structure and data integrity. Checks for: - Orphaned relations (pointing to non-existent entities) - Duplicate entity names - Invalid entity data (missing name/type, invalid observations) - Isolated entities (no relations) - Empty observations - Missing metadata (createdAt, lastModified)
<a id="member-getgraphstats"></a>
- `getGraphStats(preloadedGraph?: ReadonlyKnowledgeGraph): Promise<GraphStats>` — Get comprehensive statistics about the knowledge graph. Provides metrics including: - Total counts of entities and relations - Entity and relation type distributions - Oldest and newest entities/relations - Date ranges for entities and relations

## See Also

[`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md) · [`AmrBatchResult`](AmrBatchResult.md) · [`AmrCheckOptions`](AmrCheckOptions.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/AnalyticsManager.ts#L16`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/AnalyticsManager.ts#L16)

<!-- END GENERATED -->
