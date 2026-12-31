[MemoryJS Reference](../../index.md) / [agent](index.md) / RelationConsolidationResult

# RelationConsolidationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/RelationConsolidator.ts:212`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L212)

**Usage**

```ts
interface RelationConsolidationResult
```

`consolidate()` result — the report plus what was actually applied.

## Import

```ts
import type { RelationConsolidationResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RelationConsolidationResult
```

## Public Members

<a id="member-applied"></a>
- `applied: boolean` — *Unverified: no doc comment*
<a id="member-relationsdeleted"></a>
- `relationsDeleted: number` — *Unverified: no doc comment*
<a id="member-relationscreated"></a>
- `relationsCreated: number` — *Unverified: no doc comment*
<a id="member-relationsscanned"></a>
- `relationsScanned: number` — *Unverified: no doc comment*
<a id="member-groupsscanned"></a>
- `groupsScanned: number` — *Unverified: no doc comment*
<a id="member-groupstruncated"></a>
- `groupsTruncated: boolean` — `true` when `maxGroups` truncated the `(from, to)` group scan.
<a id="member-exactduplicates"></a>
- `exactDuplicates: ExactDuplicateGroup[]` — *Unverified: no doc comment*
<a id="member-inverseduplicates"></a>
- `inverseDuplicates: InverseDuplicatePair[]` — *Unverified: no doc comment*
<a id="member-semanticduplicates"></a>
- `semanticDuplicates: SemanticDuplicateGroup[]` — *Unverified: no doc comment*
<a id="member-semantictierskipped"></a>
- `semanticTierSkipped: boolean` — `true` when tier 2 was skipped (no embedding provider).
<a id="member-llmtierskipped"></a>
- `llmTierSkipped: boolean` — `true` when tier 3 was skipped (no LLM provider or no `newRelations`).
<a id="member-feedback"></a>
- `feedback?: ConsolidationFeedback` — Present only when tier 3 ran successfully.
<a id="member-errors"></a>
- `errors: string[]` — *Unverified: no doc comment*

## See Also

[`ConsolidationFeedback`](ConsolidationFeedback.md) · [`ExactDuplicateGroup`](ExactDuplicateGroup.md) · [`InverseDuplicatePair`](InverseDuplicatePair.md) · [`normalizeRelationType`](normalizeRelationType.md) · [`RelationAnalyzeOptions`](RelationAnalyzeOptions.md) · [`RelationConsolidateOptions`](RelationConsolidateOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RelationConsolidator.ts#L212`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L212)

<!-- END GENERATED -->
