[MemoryJS Reference](../../index.md) / [agent](index.md) / ExplorationNotesDeps

# ExplorationNotesDeps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/ExplorationNotes.ts:74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/ExplorationNotes.ts#L74)

**Usage**

```ts
interface ExplorationNotesDeps
```

Dependencies of ExplorationNotes.

## Import

```ts
import type { ExplorationNotesDeps } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ExplorationNotesDeps
```

## Public Members

<a id="member-skills"></a>
- `skills: ExplorationSkillOps` — Skill registry the notes are written to.
<a id="member-storage"></a>
- `storage: IGraphStorage` — Storage, used to read the version of an existing skill before an update.

## See Also

[`ExplorationNotes`](ExplorationNotes.md) · [`ExplorationSkillOps`](ExplorationSkillOps.md) · [`NotesBullet`](NotesBullet.md) · [`skillNameFor`](skillNameFor.md) · [`WriteNotesInput`](WriteNotesInput.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/ExplorationNotes.ts#L74`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/ExplorationNotes.ts#L74)

<!-- END GENERATED -->
