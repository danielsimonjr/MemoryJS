[MemoryJS Reference](../../index.md) / [agent](index.md) / InstructionHistorySource

# InstructionHistorySource

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/knowledge/InstructionSetManager.ts:44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/InstructionSetManager.ts#L44)

**Usage**

```ts
interface InstructionHistorySource
```

Read-only view of a transition ledger (structural; `TransitionLedger` satisfies it).

## Import

```ts
import type { InstructionHistorySource } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface InstructionHistorySource
```

## Public Members

<a id="member-gethistory"></a>
- `getHistory(entityId: string, limit?: number): TransitionEvent[]` — Events recorded for one entity, oldest first.

## See Also

[`buildInstructionSetEntity`](buildInstructionSetEntity.md) · [`InstructionItem`](InstructionItem.md) · [`instructionItemsFor`](instructionItemsFor.md) · [`InstructionPatchResult`](InstructionPatchResult.md) · [`InstructionSetManager`](InstructionSetManager.md) · [`InstructionSetManagerOptions`](InstructionSetManagerOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/InstructionSetManager.ts#L44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/knowledge/InstructionSetManager.ts#L44)

<!-- END GENERATED -->
