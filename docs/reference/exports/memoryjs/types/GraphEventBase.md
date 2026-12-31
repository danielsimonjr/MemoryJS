[MemoryJS Reference](../../index.md) / [types](index.md) / GraphEventBase

# GraphEventBase

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2077`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2077)

**Usage**

```ts
interface GraphEventBase
```

Phase 10 Sprint 2: Base interface for all graph events.

## Import

```ts
import type { GraphEventBase } from '@danielsimonjr/memoryjs';
```

## Details

- All graph events share a common structure with timestamp and type.

### TypeScript signatures

```ts
interface GraphEventBase
```

## Public Members

<a id="member-type"></a>
- `type: GraphEventType` — Event type identifier
<a id="member-timestamp"></a>
- `timestamp: string` — ISO 8601 timestamp when the event occurred

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2077`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2077)

<!-- END GENERATED -->
