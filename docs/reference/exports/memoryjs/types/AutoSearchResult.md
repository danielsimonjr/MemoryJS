[MemoryJS Reference](../../index.md) / [types](index.md) / AutoSearchResult

# AutoSearchResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2417`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2417)

**Usage**

```ts
interface AutoSearchResult
```

Phase 10 Sprint 4: Result of automatic search method selection.

## Import

```ts
import type { AutoSearchResult } from '@danielsimonjr/memoryjs';
```

## Details

- Returned by the search_auto tool to show which method was chosen and why, along with the actual search results.

### TypeScript signatures

```ts
interface AutoSearchResult
```

## Public Members

<a id="member-selectedmethod"></a>
- `selectedMethod: SearchMethod` — The search method that was selected
<a id="member-selectionreason"></a>
- `selectionReason: string` — Why this method was selected
<a id="member-estimates"></a>
- `estimates: QueryCostEstimate[]` — Cost estimates for all considered methods
<a id="member-results"></a>
- `results: SearchResult[]` — The actual search results
<a id="member-executiontimems"></a>
- `executionTimeMs: number` — Actual execution time in milliseconds

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md) · [`BatchOperation`](BatchOperation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2417`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2417)

<!-- END GENERATED -->
