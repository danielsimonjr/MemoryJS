[MemoryJS Reference](../../index.md) / [agent](index.md) / RelationConsolidatorThresholds

# RelationConsolidatorThresholds

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/RelationConsolidator.ts:87`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L87)

**Usage**

```ts
interface RelationConsolidatorThresholds
```

Threshold knobs for `RelationConsolidator`.

## Import

```ts
import type { RelationConsolidatorThresholds } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RelationConsolidatorThresholds
```

## Public Members

<a id="member-semantic"></a>
- `semantic?: number` — Cosine similarity at/above which two same-pair relations count as semantic duplicates (tier 2). Default 0.90.

## See Also

[`ConsolidationFeedback`](ConsolidationFeedback.md) · [`ExactDuplicateGroup`](ExactDuplicateGroup.md) · [`InverseDuplicatePair`](InverseDuplicatePair.md) · [`normalizeRelationType`](normalizeRelationType.md) · [`RelationAnalyzeOptions`](RelationAnalyzeOptions.md) · [`RelationConsolidateOptions`](RelationConsolidateOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RelationConsolidator.ts#L87`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L87)

<!-- END GENERATED -->
