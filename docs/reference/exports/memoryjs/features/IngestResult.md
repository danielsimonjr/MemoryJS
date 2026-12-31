[MemoryJS Reference](../../index.md) / [features](index.md) / IngestResult

# IngestResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/IOManager.ts:98`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/IOManager.ts#L98)

**Usage**

```ts
interface IngestResult
```

Counts and details that an ingest run returns.

## Import

```ts
import type { IngestResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface IngestResult
```

## Public Members

<a id="member-entitiescreated"></a>
- `entitiesCreated: number` — *Unverified: no doc comment*
<a id="member-observationsadded"></a>
- `observationsAdded: number` — *Unverified: no doc comment*
<a id="member-skippedduplicates"></a>
- `skippedDuplicates: number` — *Unverified: no doc comment*
<a id="member-entitynames"></a>
- `entityNames: string[]` — *Unverified: no doc comment*
<a id="member-ingestid"></a>
- `ingestId: string` — *Unverified: no doc comment*
<a id="member-manifestentity"></a>
- `manifestEntity: string` — *Unverified: no doc comment*
<a id="member-chunkcount"></a>
- `chunkCount: number` — *Unverified: no doc comment*
<a id="member-tokenusage"></a>
- `tokenUsage?: IngestTokenUsage` — *Unverified: no doc comment*
<a id="member-validation"></a>
- `validation?: IngestValidationFeedback` — *Unverified: no doc comment*

## See Also

[`BackupInfo`](BackupInfo.md) · [`BackupMetadata`](BackupMetadata.md) · [`ExportFormat`](ExportFormat.md) · [`ImportFormat`](ImportFormat.md) · [`IngestInput`](IngestInput.md) · [`IngestOptions`](IngestOptions.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/IOManager.ts#L98`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/IOManager.ts#L98)

<!-- END GENERATED -->
