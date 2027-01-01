[MemoryJS Reference](../../index.md) / [types](index.md) / HybridSearchOptions

# HybridSearchOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2510`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2510)

**Usage**

```ts
interface HybridSearchOptions
```

Options for hybrid search combining multiple signals.

## Import

```ts
import type { HybridSearchOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface HybridSearchOptions
```

## Public Members

<a id="member-semanticweight"></a>
- `semanticWeight: number` — Weight for semantic similarity (0-1, default: 0.5)
<a id="member-lexicalweight"></a>
- `lexicalWeight: number` — Weight for lexical matching (0-1, default: 0.3)
<a id="member-symbolicweight"></a>
- `symbolicWeight: number` — Weight for symbolic/metadata matching (0-1, default: 0.2)
<a id="member-semantic"></a>
- `semantic?: { minSimilarity?: number; topK?: number; }` — Semantic layer options
<a id="member-lexical"></a>
- `lexical?: { useStopwords?: boolean; useStemming?: boolean; }` — Lexical layer options
<a id="member-symbolic"></a>
- `symbolic?: SymbolicFilters` — Symbolic layer filters
<a id="member-limit"></a>
- `limit?: number` — Maximum results to return

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2510`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2510)

<!-- END GENERATED -->
