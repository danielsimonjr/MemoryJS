[MemoryJS Reference](../../index.md) / [agent](index.md) / ImportConflict

# ImportConflict

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/skills/SkillPublisher.ts:69`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillPublisher.ts#L69)

**Usage**

```ts
interface ImportConflict
```

A file and entity that both changed since the last publish.

## Import

```ts
import type { ImportConflict } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/agent/skills/SkillPublisher.ts#L69`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillPublisher.ts#L69)

<!-- END GENERATED -->
