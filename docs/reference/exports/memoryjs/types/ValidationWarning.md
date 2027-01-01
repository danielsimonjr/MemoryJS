[MemoryJS Reference](../../index.md) / [types](index.md) / ValidationWarning

# ValidationWarning

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:760`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L760)

**Usage**

```ts
interface ValidationWarning
```

Represents a non-critical warning found during graph validation.

## Import

```ts
import type { ValidationWarning } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ValidationWarning
```

## Public Members

<a id="member-type"></a>
- `type: "empty_observations" | "isolated_entity" | "missing_metadata"` — Type of warning
<a id="member-message"></a>
- `message: string` — Human-readable warning message
<a id="member-details"></a>
- `details?: Record<string, unknown>` — Additional details about the warning

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L760`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L760)

<!-- END GENERATED -->
