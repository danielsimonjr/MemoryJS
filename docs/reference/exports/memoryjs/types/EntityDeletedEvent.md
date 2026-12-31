[MemoryJS Reference](../../index.md) / [types](index.md) / EntityDeletedEvent

# EntityDeletedEvent

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2128`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2128)

**Usage**

```ts
interface EntityDeletedEvent
```

Phase 10 Sprint 2: Event emitted when an entity is deleted.

## Import

```ts
import type { EntityDeletedEvent } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EntityDeletedEvent
```

## Public Members

<a id="member-type"></a>
- `type: "entity:deleted"` — Event type identifier
<a id="member-entityname"></a>
- `entityName: string` — *Unverified: no doc comment*
<a id="member-entity"></a>
- `entity?: Entity` — *Unverified: no doc comment*
<a id="member-timestamp"></a>
- `timestamp: string` — ISO 8601 timestamp when the event occurred

## Examples

**In[1]:=**
```ts
emitter.on('entity:deleted', (event) => {
  console.log(`Entity ${event.entityName} deleted`);
});
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2128`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2128)

<!-- END GENERATED -->
