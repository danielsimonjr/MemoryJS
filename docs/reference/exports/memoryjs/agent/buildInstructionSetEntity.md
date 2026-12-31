[MemoryJS Reference](../../index.md) / [agent](index.md) / buildInstructionSetEntity

# buildInstructionSetEntity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/knowledge/InstructionSetManager.ts:295`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/InstructionSetManager.ts#L295)

**Usage**

```ts
buildInstructionSetEntity(record, now)
```

Build the persisted `instruction_set` entity for a record. Exported for `KnowledgeRepository`, which creates sets during rollback.

## Import

```ts
import { buildInstructionSetEntity } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function buildInstructionSetEntity(record: InstructionSetRecord, now: string): InstructionSetEntity
```

## See Also

[`InstructionHistorySource`](InstructionHistorySource.md) · [`InstructionItem`](InstructionItem.md) · [`instructionItemsFor`](instructionItemsFor.md) · [`InstructionPatchResult`](InstructionPatchResult.md) · [`InstructionSetManager`](InstructionSetManager.md) · [`InstructionSetManagerOptions`](InstructionSetManagerOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/InstructionSetManager.ts#L295`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/InstructionSetManager.ts#L295)

<!-- END GENERATED -->
