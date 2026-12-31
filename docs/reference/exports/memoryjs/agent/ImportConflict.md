[MemoryJS Reference](../../index.md) / [agent](index.md) / ImportConflict

# ImportConflict

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/skills/SkillPublisher.ts:69`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/SkillPublisher.ts#L69)

**Usage**

```ts
interface ImportConflict
```

A file and entity that both changed since the last publish.

## Import

```ts
import type { ImportConflict } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ImportConflict
```

## Public Members

<a id="member-id"></a>
- `id: SkillId` — Skill id.
<a id="member-filehash"></a>
- `fileHash: string` — SHA-256 of the edited file.
<a id="member-entityhash"></a>
- `entityHash: string` — SHA-256 of the entity's current serialization.

## See Also

[`ImportParseError`](ImportParseError.md) · [`ImportReport`](ImportReport.md) · [`PublishOptions`](PublishOptions.md) · [`PublishResult`](PublishResult.md) · [`SKILL_MARKER_FILE`](SKILL_MARKER_FILE.md) · [`SkillPublisher`](SkillPublisher.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillPublisher.ts#L69`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/SkillPublisher.ts#L69)

<!-- END GENERATED -->
