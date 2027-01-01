[MemoryJS Reference](../../index.md) / [agent](index.md) / SemanticDuplicateGroup

# SemanticDuplicateGroup

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/RelationConsolidator.ts:161`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L161)

**Usage**

```ts
interface SemanticDuplicateGroup
```

A same-pair cluster of semantically equivalent relations (tier 2).

## Import

```ts
import type { SemanticDuplicateGroup } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SemanticDuplicateGroup
```

## Public Members

<a id="member-from"></a>
- `from: string` — *Unverified: no doc comment*
<a id="member-to"></a>
- `to: string` — *Unverified: no doc comment*
<a id="member-kept"></a>
- `kept: Relation` — Survivor (higher confidence, then weight, then older).
<a id="member-dropped"></a>
- `dropped: Relation[]` — *Unverified: no doc comment*
<a id="member-merged"></a>
- `merged: Relation` — `kept` with `confirmationCount` summed across the cluster.
<a id="member-similarity"></a>
- `similarity: number` — Weakest link similarity that admitted the cluster (≥ threshold).

## See Also

[`ConsolidationFeedback`](ConsolidationFeedback.md) · [`ExactDuplicateGroup`](ExactDuplicateGroup.md) · [`InverseDuplicatePair`](InverseDuplicatePair.md) · [`normalizeRelationType`](normalizeRelationType.md) · [`RelationAnalyzeOptions`](RelationAnalyzeOptions.md) · [`RelationConsolidateOptions`](RelationConsolidateOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RelationConsolidator.ts#L161`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L161)

<!-- END GENERATED -->
