[MemoryJS Reference](../../index.md) / [types](index.md) / DeduplicationOptions

# DeduplicationOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:238`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L238)

**Usage**

```ts
interface DeduplicationOptions
```

Options for observation deduplication at write time.

## Import

```ts
import type { DeduplicationOptions } from '@danielsimonjr/memoryjs';
```

## Details

- When enabled, new observations are compared against existing observations using TF-IDF cosine similarity. Near-duplicate observations are handled according to the specified merge strategy.
- Can be enabled globally via the `MEMORY_OBSERVATION_DEDUP` environment variable or per-call by passing options to `addObservations()`.

### TypeScript signatures

```ts
interface DeduplicationOptions
```

## Public Members

<a id="member-enabled"></a>
- `enabled: boolean` — Whether deduplication is enabled
<a id="member-similaritythreshold"></a>
- `similarityThreshold: number` — Similarity threshold (0-1) above which observations are considered duplicates. Default: 0.85
<a id="member-mergestrategy"></a>
- `mergeStrategy: "keep_both" | "keep_longest" | "keep_newest"` — Strategy for handling near-duplicate observations

## Examples

**In[1]:=**
```ts
const dedupOptions: DeduplicationOptions = {
  enabled: true,
  similarityThreshold: 0.85,
  mergeStrategy: 'keep_longest',
};

await observationManager.addObservations(
  [{ entityName: 'Alice', contents: ['Likes Italian food'] }],
  dedupOptions,
);
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L238`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L238)

<!-- END GENERATED -->
