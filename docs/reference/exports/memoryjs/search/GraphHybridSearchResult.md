[MemoryJS Reference](../../index.md) / [search](index.md) / GraphHybridSearchResult

# GraphHybridSearchResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/HybridSearchManager.ts:99`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridSearchManager.ts#L99)

**Usage**

```ts
interface GraphHybridSearchResult
```

HybridSearchResult variant whose scores may carry the normalized graph-connectivity score. Now that the canonical `matchedLayers` union includes `'graph'`, this type differs from HybridSearchResult only by the optional `scores.graph` field, so every GraphHybridSearchResult is a valid HybridSearchResult (and vice versa when the graph layer did not run). Results produced with the graph channel enabled conform to this shape.

## Import

```ts
import type { GraphHybridSearchResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface GraphHybridSearchResult
```

## Public Members

<a id="member-scores"></a>
- `scores: { semantic: number; lexical: number; symbolic: number; combined: number; } & { graph?: number; }` — *Unverified: no doc comment*
<a id="member-entity"></a>
- `entity: Entity` — *Unverified: no doc comment*
<a id="member-matchedlayers"></a>
- `matchedLayers: ("graph" | "lexical" | "semantic" | "symbolic")[]` — *Unverified: no doc comment*

## See Also

[`DEFAULT_HYBRID_WEIGHTS`](DEFAULT_HYBRID_WEIGHTS.md) · [`DEFAULT_NEIGHBOR_DAMPING`](DEFAULT_NEIGHBOR_DAMPING.md) · [`DEFAULT_NEIGHBOR_TOP_K`](DEFAULT_NEIGHBOR_TOP_K.md) · [`ExplainedHybridSearchResult`](ExplainedHybridSearchResult.md) · [`ExplainHybridOptions`](ExplainHybridOptions.md) · [`GraphHybridOptions`](GraphHybridOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/HybridSearchManager.ts#L99`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridSearchManager.ts#L99)

<!-- END GENERATED -->
