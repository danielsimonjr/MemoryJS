[MemoryJS Reference](../../index.md) / [types](index.md) / ConnectedComponentsResult

# ConnectedComponentsResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1583`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L1583)

**Usage**

```ts
interface ConnectedComponentsResult
```

Phase 4 Sprint 8: Result of connected components analysis.

## Import

```ts
import type { ConnectedComponentsResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ConnectedComponentsResult
```

## Public Members

<a id="member-components"></a>
- `components: string[][]` — Array of components, each containing array of entity names
<a id="member-count"></a>
- `count: number` — Number of components found
<a id="member-largestcomponentsize"></a>
- `largestComponentSize: number` — Size of the largest component

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1583`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L1583)

<!-- END GENERATED -->
