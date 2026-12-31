[MemoryJS Reference](../../index.md) / [agent](index.md) / RelationConsolidateOptions

# RelationConsolidateOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/RelationConsolidator.ts:124`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RelationConsolidator.ts#L124)

**Usage**

```ts
interface RelationConsolidateOptions
```

Options for `consolidate()`.

## Import

```ts
import type { RelationConsolidateOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RelationConsolidateOptions
```

## Public Members

<a id="member-apply"></a>
- `apply?: boolean` — When `true`, tier 1+2 merges are applied via `deleteRelations`/`createRelations`. Default `false` (dry-run — identical to `analyze()`). Tier 3 is ALWAYS report-only.
<a id="member-newrelations"></a>
- `newRelations?: Relation[]` — NEW relations (e.g. freshly extracted by an ingest) to validate in tier 3 against their 2-hop graph neighborhood. Ignored when no `LLMProvider` is configured.

## See Also

[`ConsolidationFeedback`](ConsolidationFeedback.md) · [`ExactDuplicateGroup`](ExactDuplicateGroup.md) · [`InverseDuplicatePair`](InverseDuplicatePair.md) · [`normalizeRelationType`](normalizeRelationType.md) · [`RelationAnalyzeOptions`](RelationAnalyzeOptions.md) · [`RelationConsolidationReport`](RelationConsolidationReport.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RelationConsolidator.ts#L124`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RelationConsolidator.ts#L124)

<!-- END GENERATED -->
