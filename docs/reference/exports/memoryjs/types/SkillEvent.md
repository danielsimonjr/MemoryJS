[MemoryJS Reference](../../index.md) / [types](index.md) / SkillEvent

# SkillEvent

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:2265`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L2265)

**Usage**

```ts
interface SkillEvent
```

Recursa (spec RS-2): event emitted by `SkillManager` after a skill write commits. `skill:added` follows a new skill entity, `skill:updated` an edit or outcome counter change, `skill:retired` a retirement.

## Import

```ts
import type { SkillEvent } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface SkillEvent
```

## Public Members

<a id="member-type"></a>
- `type: "skill:added" | "skill:updated" | "skill:retired"` — Event type identifier
<a id="member-skillid"></a>
- `skillId: string` — Id (entity name) of the skill.
<a id="member-timestamp"></a>
- `timestamp: string` — ISO 8601 timestamp when the event occurred

## Examples

**In[1]:=**
```ts
emitter.on('skill:retired', (event) => console.log(`Retired ${event.skillId}`));
```
*Not executed during generation.*

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L2265`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/types.ts#L2265)

<!-- END GENERATED -->
