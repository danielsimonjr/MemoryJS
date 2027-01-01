[MemoryJS Reference](../../index.md) / [agent](index.md) / InverseDuplicatePair

# InverseDuplicatePair

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/RelationConsolidator.ts:150`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L150)

**Usage**

```ts
interface InverseDuplicatePair
```

A bidirectional-marked relation that exists in both directions (tier 1).

## Import

```ts
import type { InverseDuplicatePair } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface InverseDuplicatePair
```

## Public Members

<a id="member-kept"></a>
- `kept: Relation` — Survivor (the bidirectional-marked one; both marked → the older).
<a id="member-dropped"></a>
- `dropped: Relation` — The redundant mirror.
<a id="member-merged"></a>
- `merged: Relation` — `kept` with `confirmationCount` summed across the pair.
<a id="member-normalizedtype"></a>
- `normalizedType: string` — *Unverified: no doc comment*

## See Also

[`ConsolidationFeedback`](ConsolidationFeedback.md) · [`ExactDuplicateGroup`](ExactDuplicateGroup.md) · [`normalizeRelationType`](normalizeRelationType.md) · [`RelationAnalyzeOptions`](RelationAnalyzeOptions.md) · [`RelationConsolidateOptions`](RelationConsolidateOptions.md) · [`RelationConsolidationReport`](RelationConsolidationReport.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RelationConsolidator.ts#L150`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L150)

<!-- END GENERATED -->
