[MemoryJS Reference](../../index.md) / [agent](index.md) / renderInstructionItems

# renderInstructionItems

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/knowledge/InstructionSetManager.ts:97`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/InstructionSetManager.ts#L97)

**Usage**

```ts
renderInstructionItems(items)
```

Markdown rendering of instruction items: one `### heading` block per item.

## Import

```ts
import { renderInstructionItems } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** items - Items to render, in order.
- **Returns:** Markdown text (empty string for no items).

## TypeScript Signatures

```ts
function renderInstructionItems(items: readonly InstructionItem[]): string
```

## See Also

[`buildInstructionSetEntity`](buildInstructionSetEntity.md) · [`InstructionHistorySource`](InstructionHistorySource.md) · [`InstructionItem`](InstructionItem.md) · [`instructionItemsFor`](instructionItemsFor.md) · [`InstructionPatchResult`](InstructionPatchResult.md) · [`InstructionSetManager`](InstructionSetManager.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/InstructionSetManager.ts#L97`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/InstructionSetManager.ts#L97)

<!-- END GENERATED -->
