[MemoryJS Reference](../../index.md) / [types](index.md) / TFIDFIndex

# TFIDFIndex

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:627`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L627)

**Usage**

```ts
interface TFIDFIndex
```

Pre-calculated TF-IDF index for fast ranked search.

## Import

```ts
import type { TFIDFIndex } from '@danielsimonjr/memoryjs';
```

## Details

- Stores document vectors and inverse document frequencies to avoid recalculating TF-IDF scores on every search.

### TypeScript signatures

```ts
interface TFIDFIndex
```

## Public Members

<a id="member-version"></a>
- `version: string` — Index format version
<a id="member-lastupdated"></a>
- `lastUpdated: string` — ISO 8601 timestamp of last index update
<a id="member-documents"></a>
- `documents: Map<string, DocumentVector>` — Document vectors for all entities
<a id="member-idf"></a>
- `idf: Map<string, number>` — Inverse document frequency for all terms

## Examples

**In[1]:=**
```ts
const index: TFIDFIndex = {
  version: "1.0",
  lastUpdated: "2024-01-15T00:00:00Z",
  documents: new Map([
    ["Alice", { entityName: "Alice", terms: {...}, documentText: "..." }]
  ]),
  idf: new Map([
    ["developer", 0.693],
    ["python", 1.386]
  ])
};
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L627`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L627)

<!-- END GENERATED -->
