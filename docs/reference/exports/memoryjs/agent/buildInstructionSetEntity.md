[MemoryJS Reference](../../index.md) / [agent](index.md) / buildInstructionSetEntity

# buildInstructionSetEntity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/knowledge/InstructionSetManager.ts:295`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/InstructionSetManager.ts#L295)

**Usage**

```ts
buildInstructionSetEntity(record, now)
```

Build the persisted `instruction_set` entity for a record. Exported for `KnowledgeRepository`, which creates sets during rollback.

## Import

```ts
import { buildInstructionSetEntity } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function buildInstructionSetEntity(record: InstructionSetRecord, now: string): InstructionSetEntity
```

## See Also

[`InstructionHistorySource`](InstructionHistorySource.md) · [`InstructionItem`](InstructionItem.md) · [`instructionItemsFor`](instructionItemsFor.md) · [`InstructionPatchResult`](InstructionPatchResult.md) · [`InstructionSetManager`](InstructionSetManager.md) · [`InstructionSetManagerOptions`](InstructionSetManagerOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/InstructionSetManager.ts#L295`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/InstructionSetManager.ts#L295)

<!-- END GENERATED -->
