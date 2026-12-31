[MemoryJS Reference](../../index.md) / [types](index.md) / TraversalOptions

# TraversalOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1545`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1545)

**Usage**

```ts
interface TraversalOptions
```

Phase 4 Sprint 6: Options for graph traversal algorithms.

## Import

```ts
import type { TraversalOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface TraversalOptions
```

## Public Members

<a id="member-direction"></a>
- `direction?: "both" | "incoming" | "outgoing"` — Direction of traversal: 'outgoing' (default), 'incoming', or 'both'
<a id="member-maxdepth"></a>
- `maxDepth?: number` — Maximum depth to traverse (default: Infinity)
<a id="member-relationtypes"></a>
- `relationTypes?: string[]` — Optional filter for relation types to follow
<a id="member-entitytypes"></a>
- `entityTypes?: string[]` — Optional filter for entity types to include

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1545`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1545)

<!-- END GENERATED -->
