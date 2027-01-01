[MemoryJS Reference](../../index.md) / [agent](index.md) / ImportParseError

# ImportParseError

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/skills/SkillPublisher.ts:79`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillPublisher.ts#L79)

**Usage**

```ts
interface ImportParseError
```

A file that could not be parsed.

## Import

```ts
import type { ImportParseError } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ImportParseError
```

## Public Members

<a id="member-id"></a>
- `id: string` — Skill id (directory name).
<a id="member-line"></a>
- `line: number` — 1-based line of the first unsupported construct.
<a id="member-reason"></a>
- `reason: string` — Reason naming the construct.

## See Also

[`ImportConflict`](ImportConflict.md) · [`ImportReport`](ImportReport.md) · [`PublishOptions`](PublishOptions.md) · [`PublishResult`](PublishResult.md) · [`SKILL_MARKER_FILE`](SKILL_MARKER_FILE.md) · [`SkillPublisher`](SkillPublisher.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillPublisher.ts#L79`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillPublisher.ts#L79)

<!-- END GENERATED -->
