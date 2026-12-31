[MemoryJS Reference](../../index.md) / [agent](index.md) / instructionItemsFor

# instructionItemsFor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/knowledge/InstructionSetManager.ts:75`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/InstructionSetManager.ts#L75)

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

### TypeScript signatures

```ts
function instructionItemsFor(sets: readonly InstructionSetRecord[], role: InstructionSetRole): InstructionItem[]
```

## See Also

[`buildInstructionSetEntity`](buildInstructionSetEntity.md) · [`InstructionHistorySource`](InstructionHistorySource.md) · [`InstructionItem`](InstructionItem.md) · [`InstructionPatchResult`](InstructionPatchResult.md) · [`InstructionSetManager`](InstructionSetManager.md) · [`InstructionSetManagerOptions`](InstructionSetManagerOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/InstructionSetManager.ts#L75`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/InstructionSetManager.ts#L75)

<!-- END GENERATED -->
