[MemoryJS Reference](../../index.md) / [types](index.md) / GraphSavedEvent

# GraphSavedEvent

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2233`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2233)

**Usage**

```ts
interface GraphSavedEvent
```

Phase 10 Sprint 2: Event emitted when the entire graph is saved.

## Import

```ts
import type { GraphSavedEvent } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface GraphSavedEvent
```

## Public Members

<a id="member-type"></a>
- `type: "graph:saved"` — Event type identifier
<a id="member-entitycount"></a>
- `entityCount: number` — *Unverified: no doc comment*
<a id="member-relationcount"></a>
- `relationCount: number` — *Unverified: no doc comment*
<a id="member-timestamp"></a>
- `timestamp: string` — ISO 8601 timestamp when the event occurred

## Examples

**In[1]:=**
```ts
emitter.on('graph:saved', (event) => {
  console.log(`Graph saved with ${event.entityCount} entities`);
});
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2233`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L2233)

<!-- END GENERATED -->
