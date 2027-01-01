[MemoryJS Reference](../../index.md) / [agent](index.md) / InstructionSetManager

# InstructionSetManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/knowledge/InstructionSetManager.ts:124`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/InstructionSetManager.ts#L124)

**Usage**

```ts
new InstructionSetManager(storage, options?)
```

Storage-backed registry of instruction sets.

## Import

```ts
import { InstructionSetManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class InstructionSetManager
new InstructionSetManager(storage: IGraphStorage, options?: InstructionSetManagerOptions): InstructionSetManager
```

## Public Members

<a id="member-add"></a>
- `add(input: { role: InstructionSetRole; sections?: InstructionSection[]; id?: string; }): Promise<string>` — Create an instruction set. Returns its id (`instructions-<role>-<shortId>` unless `id` is given). An existing set with the same explicit id is returned unchanged.
<a id="member-get"></a>
- `get(id: string): InstructionSetRecord | undefined` — Look up one instruction set by id (synchronous name-index read). On a storage that cannot load synchronously (JSONL segment mode, a file read by mmap) and has not loaded yet, this method throws `StorageNotLoadedError`: call `await storage.ensureLoaded()` first.
<a id="member-list"></a>
- `list(role?: InstructionSetRole): Promise<InstructionSetRecord[]>` — All instruction sets, optionally restricted to one role.
<a id="member-patchsection"></a>
- `patchSection(id: string, heading: string, text: string, sources: SkillSource[], options?: { expectedVersion?: number; }): Promise<InstructionPatchResult>` — Replace the text of a section, or append it when the heading is new. OCC: when `expectedVersion` is given and differs from the live entity version, nothing is written and `'version-conflict'` is returned.
<a id="member-render"></a>
- `render(role: InstructionSetRole, options?: { budgetTokens?: number; multiplier?: number; }): Promise<string>` — Render the sections applicable to `role` as Markdown, trimmed in order to `budgetTokens` (estimated with `estimateTokensFromText`).
<a id="member-history"></a>
- `history(id: string, limit?: number): TransitionEvent[]` — Transition history of one instruction set, oldest first. Empty when no ledger is configured.

## Examples

**In[1]:=**
```ts
const sets = new InstructionSetManager(storage);
const id = await sets.add({ role: 'solver', sections: [] });
await sets.patchSection(id, 'Goal', 'Answer with citations.', [], { expectedVersion: 1 });
const prompt = sets.render('solver', { budgetTokens: 800 });
```
*Not executed during generation.*

## See Also

[`buildInstructionSetEntity`](buildInstructionSetEntity.md) · [`InstructionHistorySource`](InstructionHistorySource.md) · [`InstructionItem`](InstructionItem.md) · [`instructionItemsFor`](instructionItemsFor.md) · [`InstructionPatchResult`](InstructionPatchResult.md) · [`InstructionSetManagerOptions`](InstructionSetManagerOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/InstructionSetManager.ts#L124`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/InstructionSetManager.ts#L124)

<!-- END GENERATED -->
