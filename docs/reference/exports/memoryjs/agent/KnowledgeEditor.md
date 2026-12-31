[MemoryJS Reference](../../index.md) / [agent](index.md) / KnowledgeEditor

# KnowledgeEditor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/learning/KnowledgeEditor.ts:196`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/KnowledgeEditor.ts#L196)

**Usage**

```ts
new KnowledgeEditor(deps)
```

Turns diagnoses into a knowledge revision without writing to the repository.

## Import

```ts
import { KnowledgeEditor } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class KnowledgeEditor
new KnowledgeEditor(deps: KnowledgeEditorDeps): KnowledgeEditor
```

## Public Members

<a id="member-edit"></a>
- `edit(diagnoses: Diagnosis[], ctx: KnowledgeEditContext, signal?: AbortSignal): Promise<KnowledgeRevisionRecord>` — Build the revision for one round. Identical ops are emitted once.

## Examples

**In[1]:=**
```ts
const editor = new KnowledgeEditor({ skills, llmProvider });
const revision = await editor.edit(diagnoses, { tasks, results, knowledge, round: 0, baseSnapshotId: 'K-0' });
```
*Not executed during generation.*

## See Also

[`KnowledgeEditContext`](KnowledgeEditContext.md) · [`KnowledgeEditorDeps`](KnowledgeEditorDeps.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/KnowledgeEditor.ts#L196`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/KnowledgeEditor.ts#L196)

<!-- END GENERATED -->
