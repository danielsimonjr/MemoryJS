[MemoryJS Reference](../../index.md) / [types](index.md) / ENTITY_STATUS_TRANSITIONS

# ENTITY_STATUS_TRANSITIONS

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/types/types.ts:45`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L45)

**Usage**

```ts
ENTITY_STATUS_TRANSITIONS
```

Allowed status transitions. Each entry is `[from, to]`. Used by both the runtime guard in `EntityStateMachine` and any caller that needs to gate UI on whether a transition is legal.

## Import

```ts
import { ENTITY_STATUS_TRANSITIONS } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const ENTITY_STATUS_TRANSITIONS: readonly (readonly [EntityStatus, EntityStatus])[]
```

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L45`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L45)

<!-- END GENERATED -->
