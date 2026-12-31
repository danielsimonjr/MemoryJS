[MemoryJS Reference](../../index.md) / [agent](index.md) / SkillPublisher

# SkillPublisher

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/skills/SkillPublisher.ts:123`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/SkillPublisher.ts#L123)

**Usage**

```ts
new SkillPublisher(storage, skills, options)
```

Publishes and imports the SKILL.md tree for a storage. Directories are confined to the publisher's root: `..`, absolute paths outside the root, the root itself, symlink escapes and `/proc`, `/sys`, `/dev` are refused with a `ValidationError` (`errors[0]` is `dir:<reason>`) before anything is created.

## Import

```ts
import { SkillPublisher } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class SkillPublisher
new SkillPublisher(storage: IGraphStorage, skills: SkillManager, options?: SkillPublisherOptions): SkillPublisher
```

## Public Members

<a id="member-publish"></a>
- `publish(dir: string, options?: PublishOptions): Promise<PublishResult>` — Publish every non-retired skill to `dir` atomically.
<a id="member-importskills"></a>
- `importSkills(dir: string): Promise<ImportReport>` — Compare the tree at `dir` with the entities and absorb or report each skill. Never overwrites a file and an entity that both changed.

## See Also

[`ImportConflict`](ImportConflict.md) · [`ImportParseError`](ImportParseError.md) · [`ImportReport`](ImportReport.md) · [`PublishOptions`](PublishOptions.md) · [`PublishResult`](PublishResult.md) · [`SKILL_MARKER_FILE`](SKILL_MARKER_FILE.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillPublisher.ts#L123`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/skills/SkillPublisher.ts#L123)

<!-- END GENERATED -->
