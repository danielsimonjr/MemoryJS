[MemoryJS Reference](../../index.md) / [types](index.md) / GraphEventType

# GraphEventType

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/types.ts:2057`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2057)

**Usage**

```ts
type GraphEventType
```

Phase 10 Sprint 2: Types of graph events that can be emitted.

## Import

```ts
import type { GraphEventType } from '@danielsimonjr/memoryjs';
```

## Details

- Used by GraphEventEmitter to categorize graph changes.

### TypeScript signatures

```ts
type GraphEventType =
  | 'entity:created'
  | 'entity:updated'
  | 'entity:deleted'
  | 'entity:renamed'
  | 'relation:created'
  | 'relation:deleted'
  | 'observation:added'
  | 'observation:deleted'
  | 'graph:saved'
  | 'graph:loaded'
  | 'skill:added'
  | 'skill:updated'
  | 'skill:retired';
```

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2057`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2057)

<!-- END GENERATED -->
