[MemoryJS Reference](../../index.md) / [types](index.md) / RelationCreatedEvent

# RelationCreatedEvent

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2169`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2169)

**Usage**

```ts
interface RelationCreatedEvent
```

Phase 10 Sprint 2: Event emitted when a relation is created.

## Import

```ts
import type { RelationCreatedEvent } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RelationCreatedEvent
```

## Public Members

<a id="member-type"></a>
- `type: "relation:created"` — Event type identifier
<a id="member-relation"></a>
- `relation: Relation` — *Unverified: no doc comment*
<a id="member-timestamp"></a>
- `timestamp: string` — ISO 8601 timestamp when the event occurred

## Examples

**In[1]:=**
```ts
emitter.on('relation:created', (event) => {
  console.log(`Relation ${event.relation.from} -> ${event.relation.to} created`);
});
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2169`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2169)

<!-- END GENERATED -->
