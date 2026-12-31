[MemoryJS Reference](../../index.md) / [types](index.md) / SubQuery

# SubQuery

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2597`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L2597)

**Usage**

```ts
interface SubQuery
```

A sub-query within a query plan.

## Import

```ts
import type { SubQuery } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface SubQuery
```

## Public Members

<a id="member-id"></a>
- `id: string` — *Unverified: no doc comment*
<a id="member-query"></a>
- `query: string` — *Unverified: no doc comment*
<a id="member-targetlayer"></a>
- `targetLayer: "semantic" | "hybrid" | "lexical" | "symbolic"` — *Unverified: no doc comment*
<a id="member-priority"></a>
- `priority: number` — *Unverified: no doc comment*
<a id="member-filters"></a>
- `filters?: SymbolicFilters` — *Unverified: no doc comment*
<a id="member-dependson"></a>
- `dependsOn?: string[]` — *Unverified: no doc comment*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2597`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L2597)

<!-- END GENERATED -->
