[MemoryJS Reference](../../index.md) / [features](index.md) / IngestInput

# IngestInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/IOManager.ts:57`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/IOManager.ts#L57)

**Usage**

```ts
interface IngestInput
```

Conversation input for an ingest run: an ordered list of role-tagged messages.

## Import

```ts
import type { IngestInput } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface IngestInput
```

## Public Members

<a id="member-messages"></a>
- `messages: { role: 'user' | 'assistant' | 'system'; content: string; timestamp?: string; }[]` — *Unverified: no doc comment*
<a id="member-source"></a>
- `source?: string` — *Unverified: no doc comment*
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — *Unverified: no doc comment*

## See Also

[`BackupInfo`](BackupInfo.md) · [`BackupMetadata`](BackupMetadata.md) · [`ExportFormat`](ExportFormat.md) · [`ImportFormat`](ImportFormat.md) · [`IngestOptions`](IngestOptions.md) · [`IngestProduced`](IngestProduced.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/IOManager.ts#L57`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/IOManager.ts#L57)

<!-- END GENERATED -->
