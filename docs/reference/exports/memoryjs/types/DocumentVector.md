[MemoryJS Reference](../../index.md) / [types](index.md) / DocumentVector

# DocumentVector

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:595`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L595)

**Usage**

```ts
interface DocumentVector
```

Document vector for TF-IDF index.

## Import

```ts
import type { DocumentVector } from '@danielsimonjr/memoryjs';
```

## Details

- Stores pre-calculated term frequencies for a single entity document. Used to speed up ranked search by avoiding recalculation.

### TypeScript signatures

```ts
interface DocumentVector
```

## Public Members

<a id="member-entityname"></a>
- `entityName: string` — Entity name this vector represents
<a id="member-terms"></a>
- `terms: Record<string, number>` — Map of term to frequency in this document
<a id="member-documenttext"></a>
- `documentText: string` — Original document text (for cache invalidation)

## Examples

**In[1]:=**
```ts
const vector: DocumentVector = {
  entityName: "Alice",
  terms: { "developer": 2, "python": 1, "senior": 1 },
  documentText: "Alice is a senior developer who codes in Python"
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L595`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L595)

<!-- END GENERATED -->
