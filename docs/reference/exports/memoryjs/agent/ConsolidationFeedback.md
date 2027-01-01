[MemoryJS Reference](../../index.md) / [agent](index.md) / ConsolidationFeedback

# ConsolidationFeedback

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/RelationConsolidator.ts:183`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L183)

**Usage**

```ts
interface ConsolidationFeedback
```

Tier-3 corrective-feedback report. Never applied by the consolidator.

## Import

```ts
import type { ConsolidationFeedback } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ConsolidationFeedback
```

## Public Members

<a id="member-verdicts"></a>
- `verdicts: RelationVerdict[]` — *Unverified: no doc comment*
<a id="member-batchsize"></a>
- `batchSize: number` — Relations actually sent to the LLM (post `maxLlmBatch` clipping).
<a id="member-truncated"></a>
- `truncated: boolean` — `true` when `maxLlmBatch` clipped the caller's batch.
<a id="member-neighborhoodsize"></a>
- `neighborhoodSize: number` — Relations included in the 2-hop neighborhood snapshot.

## See Also

[`ExactDuplicateGroup`](ExactDuplicateGroup.md) · [`InverseDuplicatePair`](InverseDuplicatePair.md) · [`normalizeRelationType`](normalizeRelationType.md) · [`RelationAnalyzeOptions`](RelationAnalyzeOptions.md) · [`RelationConsolidateOptions`](RelationConsolidateOptions.md) · [`RelationConsolidationReport`](RelationConsolidationReport.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RelationConsolidator.ts#L183`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L183)

<!-- END GENERATED -->
