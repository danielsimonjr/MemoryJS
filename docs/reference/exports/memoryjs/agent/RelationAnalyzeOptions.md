[MemoryJS Reference](../../index.md) / [agent](index.md) / RelationAnalyzeOptions

# RelationAnalyzeOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/RelationConsolidator.ts:114`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RelationConsolidator.ts#L114)

**Usage**

```ts
interface RelationAnalyzeOptions
```

Options for `analyze()`.

## Import

```ts
import type { RelationAnalyzeOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RelationAnalyzeOptions
```

## Public Members

<a id="member-newrelations"></a>
- `newRelations?: Relation[]` — NEW relations (e.g. freshly extracted by an ingest) to validate in tier 3 against their 2-hop graph neighborhood. Ignored when no `LLMProvider` is configured.

## See Also

[`ConsolidationFeedback`](ConsolidationFeedback.md) · [`ExactDuplicateGroup`](ExactDuplicateGroup.md) · [`InverseDuplicatePair`](InverseDuplicatePair.md) · [`normalizeRelationType`](normalizeRelationType.md) · [`RelationConsolidateOptions`](RelationConsolidateOptions.md) · [`RelationConsolidationReport`](RelationConsolidationReport.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RelationConsolidator.ts#L114`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/RelationConsolidator.ts#L114)

<!-- END GENERATED -->
