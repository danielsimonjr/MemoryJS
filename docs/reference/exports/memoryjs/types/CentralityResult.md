[MemoryJS Reference](../../index.md) / [types](index.md) / CentralityResult

# CentralityResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1595`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L1595)

**Usage**

```ts
interface CentralityResult
```

Phase 4 Sprint 8: Result of centrality analysis.

## Import

```ts
import type { CentralityResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface CentralityResult
```

## Public Members

<a id="member-scores"></a>
- `scores: Map<string, number>` — Centrality scores for each entity
<a id="member-topentities"></a>
- `topEntities: { name: string; score: number; }[]` — Top N entities by centrality (name and score)
<a id="member-algorithm"></a>
- `algorithm: "degree" | "betweenness" | "pagerank" | "hits-hubs" | "hits-authorities"` — Centrality algorithm used

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1595`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L1595)

<!-- END GENERATED -->
