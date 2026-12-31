[MemoryJS Reference](../../index.md) / [features](index.md) / SplitResult

# SplitResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/IOManager.ts:123`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/IOManager.ts#L123)

**Usage**

```ts
interface SplitResult
```

Result of a transcript split: session counts and a preview of each kept session.

## Import

```ts
import type { SplitResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface SplitResult
```

## Public Members

<a id="member-sessionsfound"></a>
- `sessionsFound: number` — *Unverified: no doc comment*
<a id="member-sessionskept"></a>
- `sessionsKept: number` — *Unverified: no doc comment*
<a id="member-sessionsskipped"></a>
- `sessionsSkipped: number` — *Unverified: no doc comment*
<a id="member-sessions"></a>
- `sessions: { index: number; messageCount: number; preview: string; }[]` — *Unverified: no doc comment*

## See Also

[`BackupInfo`](BackupInfo.md) · [`BackupMetadata`](BackupMetadata.md) · [`ExportFormat`](ExportFormat.md) · [`ImportFormat`](ImportFormat.md) · [`IngestInput`](IngestInput.md) · [`IngestOptions`](IngestOptions.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/IOManager.ts#L123`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/IOManager.ts#L123)

<!-- END GENERATED -->
