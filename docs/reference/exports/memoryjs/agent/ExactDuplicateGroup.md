[MemoryJS Reference](../../index.md) / [agent](index.md) / ExactDuplicateGroup

# ExactDuplicateGroup

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/RelationConsolidator.ts:136`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L136)

**Usage**

```ts
interface ExactDuplicateGroup
```

A same-pair group of trivial `relationType` spelling variants (tier 1).

## Import

```ts
import type { ExactDuplicateGroup } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ExactDuplicateGroup
```

## Public Members

<a id="member-from"></a>
- `from: string` — *Unverified: no doc comment*
<a id="member-to"></a>
- `to: string` — *Unverified: no doc comment*
<a id="member-canonicaltype"></a>
- `canonicalType: string` — Canonical literal spelling (most-used graph-wide, tie → oldest).
<a id="member-normalizedtype"></a>
- `normalizedType: string` — Normalization key shared by all members (e.g. `works_at`).
<a id="member-members"></a>
- `members: Relation[]` — All same-pair spelling variants, including the canonical one if present.
<a id="member-merged"></a>
- `merged: Relation` — The single relation that exists after the merge is applied.

## See Also

[`ConsolidationFeedback`](ConsolidationFeedback.md) · [`InverseDuplicatePair`](InverseDuplicatePair.md) · [`normalizeRelationType`](normalizeRelationType.md) · [`RelationAnalyzeOptions`](RelationAnalyzeOptions.md) · [`RelationConsolidateOptions`](RelationConsolidateOptions.md) · [`RelationConsolidationReport`](RelationConsolidationReport.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RelationConsolidator.ts#L136`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L136)

<!-- END GENERATED -->
