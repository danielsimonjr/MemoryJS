[MemoryJS Reference](../../index.md) / [types](index.md) / HybridSearchResult

# HybridSearchResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2536`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2536)

**Usage**

```ts
interface HybridSearchResult
```

Result from hybrid search with per-layer scores.

## Import

```ts
import type { HybridSearchResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface HybridSearchResult
```

## Public Members

<a id="member-entity"></a>
- `entity: Entity` — *Unverified: no doc comment*
<a id="member-scores"></a>
- `scores: { semantic: number; lexical: number; symbolic: number; combined: number; }` — *Unverified: no doc comment*
<a id="member-matchedlayers"></a>
- `matchedLayers: ("graph" | "lexical" | "semantic" | "symbolic")[]` — *Unverified: no doc comment*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2536`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2536)

<!-- END GENERATED -->
