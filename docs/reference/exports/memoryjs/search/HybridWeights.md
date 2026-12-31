[MemoryJS Reference](../../index.md) / [search](index.md) / HybridWeights

# HybridWeights

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/HybridScorer.ts:67`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridScorer.ts#L67)

**Usage**

```ts
interface HybridWeights
```

Weight of each layer in the combined score.

## Import

```ts
import type { HybridWeights } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface HybridWeights
```

## Public Members

<a id="member-semantic"></a>
- `semantic: number` — *Unverified: no doc comment*
<a id="member-lexical"></a>
- `lexical: number` — *Unverified: no doc comment*
<a id="member-symbolic"></a>
- `symbolic: number` — *Unverified: no doc comment*
<a id="member-graph"></a>
- `graph: number` — Graph-connectivity channel weight. Default 0 = disabled (legacy behavior).

## See Also

[`DEFAULT_SCORER_WEIGHTS`](DEFAULT_SCORER_WEIGHTS.md) · [`GraphLayerResult`](GraphLayerResult.md) · [`HybridScorer`](HybridScorer.md) · [`HybridScorerOptions`](HybridScorerOptions.md) · [`LexicalSearchResult`](LexicalSearchResult.md) · [`ScoredResult`](ScoredResult.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/HybridScorer.ts#L67`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridScorer.ts#L67)

<!-- END GENERATED -->
