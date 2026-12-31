[MemoryJS Reference](../../index.md) / [features](index.md) / IngestOptions

# IngestOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/IOManager.ts:83`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/IOManager.ts#L83)

**Usage**

```ts
interface IngestOptions
```

Options that control how an ingest run maps messages to entities and observations.

## Import

```ts
import type { IngestOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface IngestOptions
```

## Public Members

<a id="member-projectid"></a>
- `projectId?: string` — *Unverified: no doc comment*
<a id="member-entitytype"></a>
- `entityType?: string` — *Unverified: no doc comment*
<a id="member-tags"></a>
- `tags?: string[]` — *Unverified: no doc comment*
<a id="member-chunkby"></a>
- `chunkBy?: "exchange" | "fixed" | "paragraph"` — *Unverified: no doc comment*
<a id="member-maxchunksize"></a>
- `maxChunkSize?: number` — *Unverified: no doc comment*
<a id="member-deduplicatethreshold"></a>
- `deduplicateThreshold?: number` — *Unverified: no doc comment*
<a id="member-dryrun"></a>
- `dryRun?: boolean` — *Unverified: no doc comment*
<a id="member-mode"></a>
- `mode?: IngestMode` — *Unverified: no doc comment*
<a id="member-keepsourcetext"></a>
- `keepSourceText?: boolean` — *Unverified: no doc comment*
<a id="member-llmprovider"></a>
- `llmProvider?: LLMProvider` — *Unverified: no doc comment*
<a id="member-validate"></a>
- `validate?: ((produced: IngestProduced) => Promise<IngestValidationFeedback>)` — *Unverified: no doc comment*

## See Also

[`BackupInfo`](BackupInfo.md) · [`BackupMetadata`](BackupMetadata.md) · [`ExportFormat`](ExportFormat.md) · [`ImportFormat`](ImportFormat.md) · [`IngestInput`](IngestInput.md) · [`IngestProduced`](IngestProduced.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/IOManager.ts#L83`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/IOManager.ts#L83)

<!-- END GENERATED -->
