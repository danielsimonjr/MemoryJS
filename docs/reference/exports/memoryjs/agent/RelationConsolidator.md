[MemoryJS Reference](../../index.md) / [agent](index.md) / RelationConsolidator

# RelationConsolidator

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/RelationConsolidator.ts:419`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L419)

**Usage**

```ts
new RelationConsolidator(relationOps, entityOps?, options?)
```

Three-tier relation janitor. See module doc for tier semantics.

## Import

```ts
import { RelationConsolidator } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class RelationConsolidator
new RelationConsolidator(relationOps: RelationConsolidatorRelationOps, entityOps?: RelationConsolidatorEntityOps, options?: RelationConsolidatorOptions): RelationConsolidator
```

## Public Members

<a id="member-analyze"></a>
- `analyze(options?: RelationAnalyzeOptions): Promise<RelationConsolidationReport>` — Dry-run all tiers and return the consolidated report. Never mutates the graph (all tiers report-only).
<a id="member-consolidate"></a>
- `consolidate(options?: RelationConsolidateOptions): Promise<RelationConsolidationResult>` — Run `analyze()` and — when `apply: true` — apply tier 1+2 merges via `deleteRelations`/`createRelations`. Tier 3 is always report-only. With `apply` unset/false this is an alias for `analyze()`.

## Examples

**In[1]:=**
```ts
const janitor = new RelationConsolidator(relationManager, entityManager, {
  embedding: semanticSearch.getEmbeddingService(), // optional → tier 2
  llm: myProvider,                                 // optional → tier 3
});

// Dry-run: every tier reports, nothing mutates.
const report = await janitor.analyze({ newRelations: freshlyIngested });

// Apply tier 1+2 merges (tier 3 stays report-only).
const result = await janitor.consolidate({ apply: true });
```
*Not executed during generation.*

## See Also

[`ConsolidationFeedback`](ConsolidationFeedback.md) · [`ExactDuplicateGroup`](ExactDuplicateGroup.md) · [`InverseDuplicatePair`](InverseDuplicatePair.md) · [`normalizeRelationType`](normalizeRelationType.md) · [`RelationAnalyzeOptions`](RelationAnalyzeOptions.md) · [`RelationConsolidateOptions`](RelationConsolidateOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RelationConsolidator.ts#L419`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L419)

<!-- END GENERATED -->
