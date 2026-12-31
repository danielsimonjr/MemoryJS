[MemoryJS Reference](../../index.md) / [agent](index.md) / ExplorationNotes

# ExplorationNotes

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/bootstrap/ExplorationNotes.ts:102`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/ExplorationNotes.ts#L102)

**Usage**

```ts
new ExplorationNotes(deps)
```

Writes the exploration cheatsheet for a corpus.

## Import

```ts
import { ExplorationNotes } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class ExplorationNotes
new ExplorationNotes(deps: ExplorationNotesDeps): ExplorationNotes
```

## Public Members

<a id="member-write"></a>
- `write(input: WriteNotesInput): Promise<SkillId>` — Write (or update) the cheatsheet skill for `corpusLabel`.

## Examples

**In[1]:=**
```ts
const notes = new ExplorationNotes({ skills, storage });
const skillId = await notes.write({ corpusLabel: 'invoices', navigationMap, coverage, nodes });
```
*Not executed during generation.*

## See Also

[`ExplorationNotesDeps`](ExplorationNotesDeps.md) · [`ExplorationSkillOps`](ExplorationSkillOps.md) · [`NotesBullet`](NotesBullet.md) · [`skillNameFor`](skillNameFor.md) · [`WriteNotesInput`](WriteNotesInput.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/ExplorationNotes.ts#L102`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/ExplorationNotes.ts#L102)

<!-- END GENERATED -->
