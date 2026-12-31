[MemoryJS Reference](../../index.md) / [types](index.md) / QueryCostEstimatorOptions

# QueryCostEstimatorOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2437`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L2437)

**Usage**

```ts
interface QueryCostEstimatorOptions
```

Phase 10 Sprint 4: Options for the QueryCostEstimator.

## Import

```ts
import type { QueryCostEstimatorOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface QueryCostEstimatorOptions
```

## Public Members

<a id="member-basictimeperentity"></a>
- `basicTimePerEntity?: number` — Base time in ms for basic search per entity (default: 0.01)
<a id="member-rankedtimeperentity"></a>
- `rankedTimePerEntity?: number` — Base time in ms for ranked search per entity (default: 0.05)
<a id="member-booleantimeperentity"></a>
- `booleanTimePerEntity?: number` — Base time in ms for boolean search per entity (default: 0.02)
<a id="member-fuzzytimeperentity"></a>
- `fuzzyTimePerEntity?: number` — Base time in ms for fuzzy search per entity (default: 0.1)
<a id="member-semantictimeperentity"></a>
- `semanticTimePerEntity?: number` — Base time in ms for semantic search per entity (default: 0.5)
<a id="member-lowcomplexitythreshold"></a>
- `lowComplexityThreshold?: number` — Threshold for "low" complexity (entity count, default: 100)
<a id="member-highcomplexitythreshold"></a>
- `highComplexityThreshold?: number` — Threshold for "high" complexity (entity count, default: 1000)

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2437`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L2437)

<!-- END GENERATED -->
