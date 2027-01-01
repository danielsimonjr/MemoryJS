[MemoryJS Reference](../../index.md) / [search](index.md) / HybridScorerOptions

# HybridScorerOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/HybridScorer.ts:85`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridScorer.ts#L85)

**Usage**

```ts
interface HybridScorerOptions
```

Options for `HybridScorer`: layer weights, minimum combined score, and weight normalization.

## Import

```ts
import type { HybridScorerOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface HybridScorerOptions
```

## Public Members

<a id="member-weights"></a>
- `weights?: Partial<HybridWeights>` — *Unverified: no doc comment*
<a id="member-minscore"></a>
- `minScore?: number` — *Unverified: no doc comment*
<a id="member-normalizeweights"></a>
- `normalizeWeights?: boolean` — *Unverified: no doc comment*

## See Also

[`DEFAULT_SCORER_WEIGHTS`](DEFAULT_SCORER_WEIGHTS.md) · [`GraphLayerResult`](GraphLayerResult.md) · [`HybridScorer`](HybridScorer.md) · [`HybridWeights`](HybridWeights.md) · [`LexicalSearchResult`](LexicalSearchResult.md) · [`ScoredResult`](ScoredResult.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/HybridScorer.ts#L85`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridScorer.ts#L85)

<!-- END GENERATED -->
