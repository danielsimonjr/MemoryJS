[MemoryJS Reference](../../index.md) / [search](index.md) / EvidencePathSet

# EvidencePathSet

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/EvidencePathBuilder.ts:51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EvidencePathBuilder.ts#L51)

**Usage**

```ts
interface EvidencePathSet
```

Evidence paths for a single result plus a truncation marker.

## Import

```ts
import type { EvidencePathSet } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EvidencePathSet
```

## Public Members

<a id="member-paths"></a>
- `paths: EvidencePath[]` — Shortest paths from anchors to the result (at most maxPathsPerResult)
<a id="member-truncated"></a>
- `truncated: boolean` — True when a cap changed the outcome: either more anchors remained after `maxPathsPerResult` paths were collected, or a bounded BFS hit `maxDepth` while unexplored graph remained (a longer path may exist).

## See Also

[`DEFAULT_EVIDENCE_MAX_DEPTH`](DEFAULT_EVIDENCE_MAX_DEPTH.md) · [`DEFAULT_EVIDENCE_MAX_PATHS_PER_RESULT`](DEFAULT_EVIDENCE_MAX_PATHS_PER_RESULT.md) · [`EvidenceAnchor`](EvidenceAnchor.md) · [`EvidencePathBuilder`](EvidencePathBuilder.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/EvidencePathBuilder.ts#L51`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/EvidencePathBuilder.ts#L51)

<!-- END GENERATED -->
