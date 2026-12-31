[MemoryJS Reference](../../index.md) / [agent](index.md) / ImportReport

# ImportReport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/skills/SkillPublisher.ts:89`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillPublisher.ts#L89)

**Usage**

```ts
interface ImportReport
```

Result of SkillPublisher.importSkills.

## Import

```ts
import type { ImportReport } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ImportReport
```

## Public Members

<a id="member-absorbed"></a>
- `absorbed: SkillId[]` — Entities updated from an edited file.
<a id="member-unchanged"></a>
- `unchanged: SkillId[]` — Files left alone (unchanged, or already equal to the entity).
<a id="member-conflicts"></a>
- `conflicts: ImportConflict[]` — Pairs that changed on both sides; never overwritten.
<a id="member-parseerrors"></a>
- `parseErrors: ImportParseError[]` — Files that could not be parsed.
<a id="member-unmatched"></a>
- `unmatched: string[]` — Directories with no matching live skill.

## See Also

[`ImportConflict`](ImportConflict.md) · [`ImportParseError`](ImportParseError.md) · [`PublishOptions`](PublishOptions.md) · [`PublishResult`](PublishResult.md) · [`SKILL_MARKER_FILE`](SKILL_MARKER_FILE.md) · [`SkillPublisher`](SkillPublisher.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillPublisher.ts#L89`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillPublisher.ts#L89)

<!-- END GENERATED -->
