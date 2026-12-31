[MemoryJS Reference](../../index.md) / [agent](index.md) / NotesBullet

# NotesBullet

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/ExplorationNotes.ts:38`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/ExplorationNotes.ts#L38)

**Usage**

```ts
interface NotesBullet
```

One cheatsheet bullet.

## Import

```ts
import type { NotesBullet } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface NotesBullet
```

## Public Members

<a id="member-text"></a>
- `text: string` — Bullet text (single line).
<a id="member-sources"></a>
- `sources: SkillSource[]` — Source references the bullet relies on.
<a id="member-uncertainty"></a>
- `uncertainty: number` — Self-assessed uncertainty in [0, 1].

## See Also

[`ExplorationNotes`](ExplorationNotes.md) · [`ExplorationNotesDeps`](ExplorationNotesDeps.md) · [`ExplorationSkillOps`](ExplorationSkillOps.md) · [`skillNameFor`](skillNameFor.md) · [`WriteNotesInput`](WriteNotesInput.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/ExplorationNotes.ts#L38`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/ExplorationNotes.ts#L38)

<!-- END GENERATED -->
