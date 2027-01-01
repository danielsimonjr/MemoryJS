[MemoryJS Reference](../../index.md) / [types](index.md) / MatchedTerm

# MatchedTerm

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/search.ts:120`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/search.ts#L120)

**Usage**

```ts
interface MatchedTerm
```

Information about a matched term.

## Import

```ts
import type { MatchedTerm } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface MatchedTerm
```

## Public Members

<a id="member-term"></a>
- `term: string` — The term that matched
<a id="member-field"></a>
- `field: "entityType" | "name" | "observation" | "tag"` — Where it matched (name, observation, tag)
<a id="member-frequency"></a>
- `frequency: number` — Number of times it matched
<a id="member-termscore"></a>
- `termScore: number` — TF-IDF or similar score for this term

## See Also

[`BooleanOpNode`](BooleanOpNode.md) · [`EvidenceLayer`](EvidenceLayer.md) · [`EvidencePath`](EvidencePath.md) · [`EvidencePathOptions`](EvidencePathOptions.md) · [`EvidencePathRelation`](EvidencePathRelation.md) · [`ExplainedSearchResult`](ExplainedSearchResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/search.ts#L120`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/search.ts#L120)

<!-- END GENERATED -->
