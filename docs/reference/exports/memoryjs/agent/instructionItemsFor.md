[MemoryJS Reference](../../index.md) / [agent](index.md) / instructionItemsFor

# instructionItemsFor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/knowledge/InstructionSetManager.ts:75`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/InstructionSetManager.ts#L75)

**Usage**

```ts
instructionItemsFor(sets, role)
```

Sections applicable to `role`: sets with that exact role plus `shared` sets. Sets are ordered by creation time then id; sections keep their order.

## Import

```ts
import { instructionItemsFor } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** sets - Instruction-set records to filter.
- **Param:** role - Requested role.
- **Returns:** Flattened section items.

## TypeScript Signatures

```ts
function instructionItemsFor(sets: readonly InstructionSetRecord[], role: InstructionSetRole): InstructionItem[]
```

## See Also

[`buildInstructionSetEntity`](buildInstructionSetEntity.md) · [`InstructionHistorySource`](InstructionHistorySource.md) · [`InstructionItem`](InstructionItem.md) · [`InstructionPatchResult`](InstructionPatchResult.md) · [`InstructionSetManager`](InstructionSetManager.md) · [`InstructionSetManagerOptions`](InstructionSetManagerOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/InstructionSetManager.ts#L75`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/InstructionSetManager.ts#L75)

<!-- END GENERATED -->
