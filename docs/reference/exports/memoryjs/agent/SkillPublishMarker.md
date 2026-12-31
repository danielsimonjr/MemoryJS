[MemoryJS Reference](../../index.md) / [agent](index.md) / SkillPublishMarker

# SkillPublishMarker

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/skills/SkillPublisher.ts:47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillPublisher.ts#L47)

**Usage**

```ts
interface SkillPublishMarker
```

Contents of SKILL_MARKER_FILE.

## Import

```ts
import type { SkillPublishMarker } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SkillPublishMarker
```

## Public Members

<a id="member-publishedat"></a>
- `publishedAt: string` — ISO timestamp of the publish.
<a id="member-snapshotid"></a>
- `snapshotId: string | null` — Knowledge snapshot the tree was built from, or `null` when not supplied.
<a id="member-skills"></a>
- `skills: Record<string, string>` — Publish baseline: SHA-256 of each published SKILL.md, keyed by skill id.

## See Also

[`ImportConflict`](ImportConflict.md) · [`ImportParseError`](ImportParseError.md) · [`ImportReport`](ImportReport.md) · [`PublishOptions`](PublishOptions.md) · [`PublishResult`](PublishResult.md) · [`SKILL_MARKER_FILE`](SKILL_MARKER_FILE.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillPublisher.ts#L47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillPublisher.ts#L47)

<!-- END GENERATED -->
