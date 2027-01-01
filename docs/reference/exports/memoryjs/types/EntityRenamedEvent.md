[MemoryJS Reference](../../index.md) / [types](index.md) / EntityRenamedEvent

# EntityRenamedEvent

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2151`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2151)

**Usage**

```ts
interface EntityRenamedEvent
```

Event emitted when an entity is renamed via `renameEntity`.

## Import

```ts
import type { EntityRenamedEvent } from '@danielsimonjr/memoryjs';
```

## Details

- Note for listeners: a rename ALSO emits `entity:deleted` (for the old name) followed by `entity:created` (for the renamed entity) so derived views that only understand create/delete (TF-IDF sync, rank priors, embedding caches) stay consistent without learning this event. Listeners therefore observe the sequence: `entity:renamed`, `entity:deleted`, `entity:created`.

### TypeScript signatures

```ts
interface EntityRenamedEvent
```

## Public Members

<a id="member-type"></a>
- `type: "entity:renamed"` — Event type identifier
<a id="member-oldname"></a>
- `oldName: string` — *Unverified: no doc comment*
<a id="member-newname"></a>
- `newName: string` — *Unverified: no doc comment*
<a id="member-entity"></a>
- `entity: Entity` — The entity after the rename (name === newName).
<a id="member-timestamp"></a>
- `timestamp: string` — ISO 8601 timestamp when the event occurred

## Examples

**In[1]:=**
```ts
emitter.on('entity:renamed', (event) => {
  console.log(`${event.oldName} -> ${event.newName}`);
});
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2151`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2151)

<!-- END GENERATED -->
