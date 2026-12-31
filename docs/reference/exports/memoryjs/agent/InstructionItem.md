[MemoryJS Reference](../../index.md) / [agent](index.md) / InstructionItem

# InstructionItem

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/knowledge/InstructionSetManager.ts:58`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/InstructionSetManager.ts#L58)

**Usage**

```ts
interface InstructionItem
```

One section flattened for rendering, tagged with its owning set.

## Import

```ts
import type { InstructionItem } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface InstructionItem
```

## Public Members

<a id="member-setid"></a>
- `setId: string` — Owning instruction-set id.
<a id="member-heading"></a>
- `heading: string` — Section heading.
<a id="member-text"></a>
- `text: string` — Section text.

## See Also

[`buildInstructionSetEntity`](buildInstructionSetEntity.md) · [`InstructionHistorySource`](InstructionHistorySource.md) · [`instructionItemsFor`](instructionItemsFor.md) · [`InstructionPatchResult`](InstructionPatchResult.md) · [`InstructionSetManager`](InstructionSetManager.md) · [`InstructionSetManagerOptions`](InstructionSetManagerOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/knowledge/InstructionSetManager.ts#L58`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/knowledge/InstructionSetManager.ts#L58)

<!-- END GENERATED -->
