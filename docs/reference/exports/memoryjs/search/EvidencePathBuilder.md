[MemoryJS Reference](../../index.md) / [search](index.md) / EvidencePathBuilder

# EvidencePathBuilder

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/EvidencePathBuilder.ts:81`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EvidencePathBuilder.ts#L81)

**Usage**

```ts
new EvidencePathBuilder(graph, options?)
```

Builds traceable evidence paths from query-anchor entities to result entities over a graph snapshot.

## Import

```ts
import { EvidencePathBuilder } from '@danielsimonjr/memoryjs';
```

## Details

- Construction cost is one pass over `graph.relations` (adjacency index); instances are cheap and intended to be created per search call when `explain: true` is requested.

### TypeScript signatures

```ts
class EvidencePathBuilder
new EvidencePathBuilder(graph: ReadonlyKnowledgeGraph, options?: EvidencePathOptions): EvidencePathBuilder
```

## Public Members

<a id="member-buildforresult"></a>
- `buildForResult(resultName: string, anchors: readonly EvidenceAnchor[]): EvidencePathSet` — Build evidence paths from the given anchors to a result entity. Anchors are deduplicated by name (first occurrence wins — pass them in layer-priority order) and tried in descending `score` order. A result that is itself an anchor yields a trivial single-node path.

## See Also

[`DEFAULT_EVIDENCE_MAX_DEPTH`](DEFAULT_EVIDENCE_MAX_DEPTH.md) · [`DEFAULT_EVIDENCE_MAX_PATHS_PER_RESULT`](DEFAULT_EVIDENCE_MAX_PATHS_PER_RESULT.md) · [`EvidenceAnchor`](EvidenceAnchor.md) · [`EvidencePathSet`](EvidencePathSet.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EvidencePathBuilder.ts#L81`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EvidencePathBuilder.ts#L81)

<!-- END GENERATED -->
