[MemoryJS Reference](../../index.md) / [types](index.md) / SemanticSearchResult

# SemanticSearchResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1709`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1709)

**Usage**

```ts
interface SemanticSearchResult
```

Phase 4 Sprint 10: Result from semantic search operations.

## Import

```ts
import type { SemanticSearchResult } from '@danielsimonjr/memoryjs';
```

## Details

- Contains the matched entity along with its similarity score to the query vector.

### TypeScript signatures

```ts
interface SemanticSearchResult
```

## Public Members

<a id="member-entity"></a>
- `entity: Entity` — The matched entity
<a id="member-similarity"></a>
- `similarity: number` — Similarity score (0.0 to 1.0, higher is more similar)

## Examples

**In[1]:=**
```ts
const results: SemanticSearchResult[] = await semanticSearch.search("machine learning");
results.forEach(r => {
  console.log(`${r.entity.name}: ${(r.similarity * 100).toFixed(1)}% similar`);
});
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1709`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1709)

<!-- END GENERATED -->
