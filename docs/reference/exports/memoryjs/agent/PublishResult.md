[MemoryJS Reference](../../index.md) / [agent](index.md) / PublishResult

# PublishResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/skills/SkillPublisher.ts:57`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillPublisher.ts#L57)

**Usage**

```ts
interface PublishResult
```

Result of SkillPublisher.publish.

## Import

```ts
import type { PublishResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PublishResult
```

## Public Members

<a id="member-dir"></a>
- `dir: string` — Absolute path of the published tree.
<a id="member-markerpath"></a>
- `markerPath: string` — Absolute path of the change marker.
<a id="member-skillcount"></a>
- `skillCount: number` — Number of skills written.
<a id="member-marker"></a>
- `marker: SkillPublishMarker` — The marker written into the tree.

## See Also

[`ImportConflict`](ImportConflict.md) · [`ImportParseError`](ImportParseError.md) · [`ImportReport`](ImportReport.md) · [`PublishOptions`](PublishOptions.md) · [`SKILL_MARKER_FILE`](SKILL_MARKER_FILE.md) · [`SkillPublisher`](SkillPublisher.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/skills/SkillPublisher.ts#L57`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/skills/SkillPublisher.ts#L57)

<!-- END GENERATED -->
