[MemoryJS Reference](../../index.md) / [search](index.md) / ExplainHybridOptions

# ExplainHybridOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/HybridSearchManager.ts:121`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridSearchManager.ts#L121)

**Usage**

```ts
interface ExplainHybridOptions
```

R2/R7 additive options for hybrid search. All default off — when absent, search behavior and result shapes are byte-identical to before these options existed.

## Import

```ts
import type { ExplainHybridOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ExplainHybridOptions
```

## Public Members

<a id="member-explain"></a>
- `explain?: boolean` — R2: when true, each result is annotated with `evidencePaths` — the graph paths connecting the query's direct anchor matches to the result — plus an `evidenceTruncated` flag. Default false = zero cost.
<a id="member-explainoptions"></a>
- `explainOptions?: EvidencePathOptions` — Caps for evidence-path construction (maxDepth, maxPathsPerResult).
<a id="member-lookfor"></a>
- `lookFor?: string` — R7: free-text description of the desired connection. When neighbor expansion (`expandNeighbors`) runs, expansion neighbors are ranked by similarity between this text and each neighbor's descriptor and carry a `lookForScore`; equal-scored neighbors are ordered best-match first.

## See Also

[`DEFAULT_HYBRID_WEIGHTS`](DEFAULT_HYBRID_WEIGHTS.md) · [`DEFAULT_NEIGHBOR_DAMPING`](DEFAULT_NEIGHBOR_DAMPING.md) · [`DEFAULT_NEIGHBOR_TOP_K`](DEFAULT_NEIGHBOR_TOP_K.md) · [`ExplainedHybridSearchResult`](ExplainedHybridSearchResult.md) · [`GraphHybridOptions`](GraphHybridOptions.md) · [`GraphHybridSearchResult`](GraphHybridSearchResult.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/HybridSearchManager.ts#L121`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/HybridSearchManager.ts#L121)

<!-- END GENERATED -->
