[MemoryJS Reference](../../index.md) / [search](index.md) / HybridScorer

# HybridScorer

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/HybridScorer.ts:92`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridScorer.ts#L92)

**Usage**

```ts
new HybridScorer(options?)
```

Combines multiple search signals using min-max normalization and configurable weights.

## Import

```ts
import { HybridScorer } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class HybridScorer
new HybridScorer(options?: HybridScorerOptions): HybridScorer
```

## Public Members

<a id="member-getweights"></a>
- `getWeights(): HybridWeights` — Get current weights configuration.
<a id="member-setweights"></a>
- `setWeights(weights: Partial<HybridWeights>): void` — Update weights configuration.
<a id="member-minmaxnormalize"></a>
- `minMaxNormalize(scores: Map<string, number>): Map<string, number>` — Min-max normalize scores to 0-1 range.
<a id="member-combine"></a>
- `combine(semanticResults: SemanticLayerResult[], lexicalResults: LexicalSearchResult[], symbolicResults: SymbolicSearchResult[], entityMap: Map<string, Entity>, graphResults?: GraphLayerResult[]): ScoredResult[]` — Combine results from all search layers.
<a id="member-getnormalizedweights"></a>
- `getNormalizedWeights(hasSemantic: boolean, hasLexical: boolean, hasSymbolic: boolean, hasGraph?: boolean): HybridWeights` — Get weights normalized to sum to 1, redistributing for missing layers.
<a id="member-combinefrommaps"></a>
- `combineFromMaps(semanticScores: Map<string, number>, lexicalScores: Map<string, number>, symbolicScores: Map<string, number>, entityMap: Map<string, Entity>, graphScores?: Map<string, number>): ScoredResult[]` — Combine scores from maps directly (alternative interface).
<a id="member-calculatescore"></a>
- `calculateScore(semanticScore: number, lexicalScore: number, symbolicScore: number, graphScore?: number): number` — Calculate combined score for a single entity.

## See Also

[`DEFAULT_SCORER_WEIGHTS`](DEFAULT_SCORER_WEIGHTS.md) · [`GraphLayerResult`](GraphLayerResult.md) · [`HybridScorerOptions`](HybridScorerOptions.md) · [`HybridWeights`](HybridWeights.md) · [`LexicalSearchResult`](LexicalSearchResult.md) · [`ScoredResult`](ScoredResult.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/HybridScorer.ts#L92`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridScorer.ts#L92)

<!-- END GENERATED -->
