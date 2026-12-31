[MemoryJS Reference](../../index.md) / [agent](index.md) / WriteNotesInput

# WriteNotesInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/ExplorationNotes.ts:55`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/ExplorationNotes.ts#L55)

**Usage**

```ts
interface WriteNotesInput
```

Input of {@link ExplorationNotes.write}.

## Import

```ts
import type { WriteNotesInput } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface WriteNotesInput
```

## Public Members

<a id="member-corpuslabel"></a>
- `corpusLabel: string` — Corpus label; the skill is keyed by it (idempotent per label).
<a id="member-navigationmap"></a>
- `navigationMap: NavigationMap` — Map returned by `CorpusMapper.map`.
<a id="member-coverage"></a>
- `coverage?: CoverageRecord[]` — Coverage records from `BoundaryRecorder`.
<a id="member-nodes"></a>
- `nodes?: NavigationNodeRecord[]` — Navigation node records (leaves are used for terminology and conventions).
<a id="member-llmprovider"></a>
- `llmProvider?: PGCompletionProvider` — Optional LLM that drafts the prose sections.
<a id="member-signal"></a>
- `signal?: AbortSignal` — Optional abort signal.

## See Also

[`ExplorationNotes`](ExplorationNotes.md) · [`ExplorationNotesDeps`](ExplorationNotesDeps.md) · [`ExplorationSkillOps`](ExplorationSkillOps.md) · [`NotesBullet`](NotesBullet.md) · [`skillNameFor`](skillNameFor.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/ExplorationNotes.ts#L55`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/ExplorationNotes.ts#L55)

<!-- END GENERATED -->
