[MemoryJS Reference](../../index.md) / [agent](index.md) / InstructionSetManagerOptions

# InstructionSetManagerOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/knowledge/InstructionSetManager.ts:50`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/InstructionSetManager.ts#L50)

**Usage**

```ts
interface InstructionSetManagerOptions
```

Options for {@link InstructionSetManager}.

## Import

```ts
import type { InstructionSetManagerOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface InstructionSetManagerOptions
```

## Public Members

<a id="member-ledger"></a>
- `ledger?: InstructionHistorySource` — Optional ledger backing `history()`. Without one, `history()` returns `[]`.
<a id="member-entitymanager"></a>
- `entityManager?: EntityManager` — Write path (pass `ctx.entityManager` so governance hooks apply). Defaults to a plain `EntityManager` over the storage.

## See Also

[`buildInstructionSetEntity`](buildInstructionSetEntity.md) · [`InstructionHistorySource`](InstructionHistorySource.md) · [`InstructionItem`](InstructionItem.md) · [`instructionItemsFor`](instructionItemsFor.md) · [`InstructionPatchResult`](InstructionPatchResult.md) · [`InstructionSetManager`](InstructionSetManager.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/InstructionSetManager.ts#L50`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/InstructionSetManager.ts#L50)

<!-- END GENERATED -->
