[MemoryJS Reference](../../index.md) / [types](index.md) / GraphLoadedEvent

# GraphLoadedEvent

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2249`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L2249)

**Usage**

```ts
interface GraphLoadedEvent
```

Phase 10 Sprint 2: Event emitted when the graph is loaded from storage.

## Import

```ts
import type { GraphLoadedEvent } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface GraphLoadedEvent
```

## Public Members

<a id="member-type"></a>
- `type: "graph:loaded"` — Event type identifier
<a id="member-entitycount"></a>
- `entityCount: number` — *Unverified: no doc comment*
<a id="member-relationcount"></a>
- `relationCount: number` — *Unverified: no doc comment*
<a id="member-timestamp"></a>
- `timestamp: string` — ISO 8601 timestamp when the event occurred

## Examples

**In[1]:=**
```ts
emitter.on('graph:loaded', (event) => {
  console.log(`Graph loaded with ${event.entityCount} entities`);
});
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2249`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L2249)

<!-- END GENERATED -->
