[MemoryJS Reference](../../index.md) / [types](index.md) / ObservationDeletedEvent

# ObservationDeletedEvent

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2217`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2217)

**Usage**

```ts
interface ObservationDeletedEvent
```

Phase 10 Sprint 2: Event emitted when observations are deleted from an entity.

## Import

```ts
import type { ObservationDeletedEvent } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ObservationDeletedEvent
```

## Public Members

<a id="member-type"></a>
- `type: "observation:deleted"` — Event type identifier
<a id="member-entityname"></a>
- `entityName: string` — *Unverified: no doc comment*
<a id="member-observations"></a>
- `observations: string[]` — *Unverified: no doc comment*
<a id="member-timestamp"></a>
- `timestamp: string` — ISO 8601 timestamp when the event occurred

## Examples

**In[1]:=**
```ts
emitter.on('observation:deleted', (event) => {
  console.log(`Deleted ${event.observations.length} observations from ${event.entityName}`);
});
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2217`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2217)

<!-- END GENERATED -->
