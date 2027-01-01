[MemoryJS Reference](../../index.md) / [types](index.md) / ScoringSignal

# ScoringSignal

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/search.ts:102`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/search.ts#L102)

**Usage**

```ts
interface ScoringSignal
```

A single scoring signal contributing to the total score.

## Import

```ts
import type { ScoringSignal } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ScoringSignal
```

## Public Members

<a id="member-name"></a>
- `name: string` — Name of this signal (e.g., 'tf-idf', 'bm25', 'semantic')
<a id="member-value"></a>
- `value: number` — Raw value of this signal
<a id="member-weight"></a>
- `weight: number` — Weight applied to this signal
<a id="member-contribution"></a>
- `contribution: number` — Contribution to final score (value * weight)
<a id="member-percentage"></a>
- `percentage: number` — Percentage of total score from this signal
<a id="member-details"></a>
- `details?: Record<string, unknown>` — Additional signal-specific details

## See Also

[`BooleanOpNode`](BooleanOpNode.md) · [`EvidenceLayer`](EvidenceLayer.md) · [`EvidencePath`](EvidencePath.md) · [`EvidencePathOptions`](EvidencePathOptions.md) · [`EvidencePathRelation`](EvidencePathRelation.md) · [`ExplainedSearchResult`](ExplainedSearchResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/search.ts#L102`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/search.ts#L102)

<!-- END GENERATED -->
