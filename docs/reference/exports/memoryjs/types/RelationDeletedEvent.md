[MemoryJS Reference](../../index.md) / [types](index.md) / RelationDeletedEvent

# RelationDeletedEvent

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2184`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2184)

**Usage**

```ts
interface RelationDeletedEvent
```

Phase 10 Sprint 2: Event emitted when a relation is deleted.

## Import

```ts
import type { RelationDeletedEvent } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RelationDeletedEvent
```

## Public Members

<a id="member-type"></a>
- `type: "relation:deleted"` — Event type identifier
<a id="member-from"></a>
- `from: string` — *Unverified: no doc comment*
<a id="member-to"></a>
- `to: string` — *Unverified: no doc comment*
<a id="member-relationtype"></a>
- `relationType: string` — *Unverified: no doc comment*
<a id="member-timestamp"></a>
- `timestamp: string` — ISO 8601 timestamp when the event occurred

## Examples

**In[1]:=**
```ts
emitter.on('relation:deleted', (event) => {
  console.log(`Relation ${event.from} -> ${event.to} (${event.relationType}) deleted`);
});
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2184`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2184)

<!-- END GENERATED -->
