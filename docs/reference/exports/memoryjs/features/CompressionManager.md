[MemoryJS Reference](../../index.md) / [features](index.md) / CompressionManager

# CompressionManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/features/CompressionManager.ts:88`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/CompressionManager.ts#L88)

**Usage**

```ts
new CompressionManager(storage, governanceHooks?)
```

Manages compression operations for the knowledge graph.

## Import

```ts
import { CompressionManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class CompressionManager
new CompressionManager(storage: GraphStorage, governanceHooks?: GovernanceHooks): CompressionManager
```

## Public Members

<a id="member-calculateentitysimilarity"></a>
- `calculateEntitySimilarity(e1: Entity, e2: Entity): number` — Calculate similarity between two entities using multiple heuristics. Uses configurable weights defined in SIMILARITY_WEIGHTS constant. See SIMILARITY_WEIGHTS for the breakdown of scoring factors.
<a id="member-findduplicates"></a>
- `findDuplicates(threshold?: number, options?: LongRunningOperationOptions): Promise<string[][]>` — Find duplicate entities in the graph based on similarity threshold. OPTIMIZED: Uses bucketing strategies to reduce O(n²) comparisons: 1. Buckets entities by entityType (only compare same types) 2. Within each type, buckets by name prefix (first 2 chars normalized) 3. Only compares entities within same or adjacent buckets 4. Uses symmetric upper-triangle intra-bucket loops and bounded Levenshtein cutoffs Phase 9B: Supports progress tracking and cancellation via LongRunningOperationOptions. Complexity: O(n·k) where k is average bucket size (typically << n)
<a id="member-mergeentities"></a>
- `mergeEntities(entityNames: string[], targetName?: string, options?: { graph?: KnowledgeGraph; skipSave?: boolean; }): Promise<Entity>` — Merge a group of entities into a single entity. Merging strategy: - First entity is kept (or renamed to targetName) - Observations: Union of all observations - Tags: Union of all tags - Importance: Maximum importance value - createdAt: Earliest date - lastModified: Current timestamp - Relations: Redirected to kept entity, duplicates removed
<a id="member-prioritydedup"></a>
- `priorityDedup(options?: { threshold?: number; dryRun?: boolean; }): Promise<{ groups: Array<{ kept: string; removed: string[]; score: number; }>; totalRemoved: number; }>` — Priority-based deduplication. When duplicates are found, keeps the entity with the highest priority score. Priority is computed from: importance (weight 0.4) > recency (0.3) > observation count (0.2) > tag count (0.1)
<a id="member-compressgraph"></a>
- `compressGraph(threshold?: number, dryRun?: boolean, options?: LongRunningOperationOptions): Promise<GraphCompressionResult>` — Compress the knowledge graph by finding and merging duplicates. OPTIMIZED: Loads graph once, performs all merges, saves once. Phase 9B: Supports progress tracking and cancellation via LongRunningOperationOptions.

## See Also

[`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md) · [`AmrBatchResult`](AmrBatchResult.md) · [`AmrCheckOptions`](AmrCheckOptions.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/CompressionManager.ts#L88`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/CompressionManager.ts#L88)

<!-- END GENERATED -->
