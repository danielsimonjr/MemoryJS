[MemoryJS Reference](../../index.md) / [search](index.md) / ExplainedHybridSearchResult

# ExplainedHybridSearchResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/HybridSearchManager.ts:144`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridSearchManager.ts#L144)

**Usage**

```ts
interface ExplainedHybridSearchResult
```

HybridSearchResult variant carrying the R2/R7 optional annotations. All fields are optional, so every ExplainedHybridSearchResult is a valid HybridSearchResult (same extension precedent as GraphHybridSearchResult).

## Import

```ts
import type { ExplainedHybridSearchResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ExplainedHybridSearchResult
```

## Public Members

<a id="member-evidencepaths"></a>
- `evidencePaths?: EvidencePath[]` — R2: evidence paths from query anchors to this result (explain: true).
<a id="member-evidencetruncated"></a>
- `evidenceTruncated?: boolean` — R2: true when evidence-path caps (maxDepth/maxPathsPerResult) bit.
<a id="member-lookforscore"></a>
- `lookForScore?: number` — R7: similarity of this expansion neighbor's descriptor to `lookFor`.
<a id="member-scores"></a>
- `scores: { semantic: number; lexical: number; symbolic: number; combined: number; } & { graph?: number; }` — *Unverified: no doc comment*
<a id="member-entity"></a>
- `entity: Entity` — *Unverified: no doc comment*
<a id="member-matchedlayers"></a>
- `matchedLayers: ("graph" | "lexical" | "semantic" | "symbolic")[]` — *Unverified: no doc comment*

## See Also

[`DEFAULT_HYBRID_WEIGHTS`](DEFAULT_HYBRID_WEIGHTS.md) · [`DEFAULT_NEIGHBOR_DAMPING`](DEFAULT_NEIGHBOR_DAMPING.md) · [`DEFAULT_NEIGHBOR_TOP_K`](DEFAULT_NEIGHBOR_TOP_K.md) · [`ExplainHybridOptions`](ExplainHybridOptions.md) · [`GraphHybridOptions`](GraphHybridOptions.md) · [`GraphHybridSearchResult`](GraphHybridSearchResult.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/HybridSearchManager.ts#L144`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridSearchManager.ts#L144)

<!-- END GENERATED -->
