[MemoryJS Reference](../../index.md) / [types](index.md) / GraphEventMap

# GraphEventMap

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2301`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L2301)

**Usage**

```ts
interface GraphEventMap
```

Phase 10 Sprint 2: Map of event types to their corresponding event interfaces.

## Import

```ts
import type { GraphEventMap } from '@danielsimonjr/memoryjs';
```

## Details

- Used for type-safe event listener registration.

## TypeScript Signatures

```ts
interface GraphEventMap
```

## Public Members

<a id="member-entity-created"></a>
- `entity:created: EntityCreatedEvent` — *Unverified: no doc comment*
<a id="member-entity-updated"></a>
- `entity:updated: EntityUpdatedEvent` — *Unverified: no doc comment*
<a id="member-entity-deleted"></a>
- `entity:deleted: EntityDeletedEvent` — *Unverified: no doc comment*
<a id="member-entity-renamed"></a>
- `entity:renamed: EntityRenamedEvent` — *Unverified: no doc comment*
<a id="member-relation-created"></a>
- `relation:created: RelationCreatedEvent` — *Unverified: no doc comment*
<a id="member-relation-deleted"></a>
- `relation:deleted: RelationDeletedEvent` — *Unverified: no doc comment*
<a id="member-observation-added"></a>
- `observation:added: ObservationAddedEvent` — *Unverified: no doc comment*
<a id="member-observation-deleted"></a>
- `observation:deleted: ObservationDeletedEvent` — *Unverified: no doc comment*
<a id="member-graph-saved"></a>
- `graph:saved: GraphSavedEvent` — *Unverified: no doc comment*
<a id="member-graph-loaded"></a>
- `graph:loaded: GraphLoadedEvent` — *Unverified: no doc comment*
<a id="member-skill-added"></a>
- `skill:added: SkillEvent` — *Unverified: no doc comment*
<a id="member-skill-updated"></a>
- `skill:updated: SkillEvent` — *Unverified: no doc comment*
<a id="member-skill-retired"></a>
- `skill:retired: SkillEvent` — *Unverified: no doc comment*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2301`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L2301)

<!-- END GENERATED -->
