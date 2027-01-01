[MemoryJS Reference](../../index.md) / [types](index.md) / GraphEvent

# GraphEvent

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/types.ts:2276`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2276)

**Usage**

```ts
type GraphEvent
```

Phase 10 Sprint 2: Union type of all possible graph events.

## Import

```ts
import type { GraphEvent } from '@danielsimonjr/memoryjs';
```

## Details

- Use this when handling any type of graph event.

### TypeScript signatures

```ts
type GraphEvent =
  | EntityCreatedEvent
  | EntityUpdatedEvent
  | EntityDeletedEvent
  | EntityRenamedEvent
  | RelationCreatedEvent
  | RelationDeletedEvent
  | ObservationAddedEvent
  | ObservationDeletedEvent
  | GraphSavedEvent
  | GraphLoadedEvent
  | SkillEvent;
```

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2276`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2276)

<!-- END GENERATED -->
