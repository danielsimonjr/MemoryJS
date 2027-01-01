[MemoryJS Reference](../../index.md) / [agent](index.md) / RelationVerdict

# RelationVerdict

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/RelationConsolidator.ts:174`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L174)

**Usage**

```ts
interface RelationVerdict
```

Structured verdict for one validated relation (tier 3).

## Import

```ts
import type { RelationVerdict } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RelationVerdict
```

## Public Members

<a id="member-relationkey"></a>
- `relationKey: string` — `"<from>|<relationType>|<to>"` — see `relationKey()`.
<a id="member-verdict"></a>
- `verdict: "ok" | "suspect" | "wrong"` — *Unverified: no doc comment*
<a id="member-reason"></a>
- `reason: string` — *Unverified: no doc comment*
<a id="member-suggestedfix"></a>
- `suggestedFix?: string` — *Unverified: no doc comment*

## See Also

[`ConsolidationFeedback`](ConsolidationFeedback.md) · [`ExactDuplicateGroup`](ExactDuplicateGroup.md) · [`InverseDuplicatePair`](InverseDuplicatePair.md) · [`normalizeRelationType`](normalizeRelationType.md) · [`RelationAnalyzeOptions`](RelationAnalyzeOptions.md) · [`RelationConsolidateOptions`](RelationConsolidateOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RelationConsolidator.ts#L174`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RelationConsolidator.ts#L174)

<!-- END GENERATED -->
