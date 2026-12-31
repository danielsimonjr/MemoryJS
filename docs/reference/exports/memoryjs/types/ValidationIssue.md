[MemoryJS Reference](../../index.md) / [types](index.md) / ValidationIssue

# ValidationIssue

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:746`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L746)

**Usage**

```ts
interface ValidationIssue
```

Represents a critical issue found during graph validation. Note: Named ValidationIssue to avoid collision with ValidationError class in utils/errors.ts

## Import

```ts
import type { ValidationIssue } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ValidationIssue
```

## Public Members

<a id="member-type"></a>
- `type: "orphaned_relation" | "duplicate_entity" | "invalid_data"` — Type of issue
<a id="member-message"></a>
- `message: string` — Human-readable issue message
<a id="member-details"></a>
- `details?: Record<string, unknown>` — Additional details about the issue

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L746`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L746)

<!-- END GENERATED -->
