[MemoryJS Reference](../../index.md) / [types](index.md) / SearchExplanation

# SearchExplanation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/search.ts:84`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/search.ts#L84)

**Usage**

```ts
interface SearchExplanation
```

Explanation of why an entity matched a search query.

## Import

```ts
import type { SearchExplanation } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SearchExplanation
```

## Public Members

<a id="member-entityname"></a>
- `entityName: string` — Entity that was matched
<a id="member-totalscore"></a>
- `totalScore: number` — Final computed score
<a id="member-signals"></a>
- `signals: ScoringSignal[]` — Breakdown of scoring signals
<a id="member-matchedterms"></a>
- `matchedTerms: MatchedTerm[]` — Terms from query that matched
<a id="member-boosts"></a>
- `boosts: ScoreBoost[]` — Boost factors applied
<a id="member-summary"></a>
- `summary: string` — Human-readable summary

## See Also

[`BooleanOpNode`](BooleanOpNode.md) · [`EvidenceLayer`](EvidenceLayer.md) · [`EvidencePath`](EvidencePath.md) · [`EvidencePathOptions`](EvidencePathOptions.md) · [`EvidencePathRelation`](EvidencePathRelation.md) · [`ExplainedSearchResult`](ExplainedSearchResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/search.ts#L84`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/search.ts#L84)

<!-- END GENERATED -->
