[MemoryJS Reference](../../index.md) / [search](index.md) / ScoredResult

# ScoredResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/HybridScorer.ts:45`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/HybridScorer.ts#L45)

**Usage**

```ts
interface ScoredResult
```

One combined result: normalized per-layer scores, raw scores and the weighted total.

## Import

```ts
import type { ScoredResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ScoredResult
```

## Public Members

<a id="member-entityname"></a>
- `entityName: string` — *Unverified: no doc comment*
<a id="member-entity"></a>
- `entity: Entity` — *Unverified: no doc comment*
<a id="member-scores"></a>
- `scores: { semantic: number; lexical: number; symbolic: number; graph: number; combined: number; }` — *Unverified: no doc comment*
<a id="member-matchedlayers"></a>
- `matchedLayers: ("semantic" | "lexical" | "symbolic" | "graph")[]` — *Unverified: no doc comment*
<a id="member-rawscores"></a>
- `rawScores: { semantic?: number; lexical?: number; symbolic?: number; graph?: number; }` — *Unverified: no doc comment*

## See Also

[`DEFAULT_SCORER_WEIGHTS`](DEFAULT_SCORER_WEIGHTS.md) · [`GraphLayerResult`](GraphLayerResult.md) · [`HybridScorer`](HybridScorer.md) · [`HybridScorerOptions`](HybridScorerOptions.md) · [`HybridWeights`](HybridWeights.md) · [`LexicalSearchResult`](LexicalSearchResult.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/HybridScorer.ts#L45`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/HybridScorer.ts#L45)

<!-- END GENERATED -->
