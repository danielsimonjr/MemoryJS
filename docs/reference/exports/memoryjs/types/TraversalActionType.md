[MemoryJS Reference](../../index.md) / [types](index.md) / TraversalActionType

# TraversalActionType

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/reconstruction.ts:163`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L163)

**Usage**

```ts
type TraversalActionType
```

A traversal action the agent may take over the memory graph (paper §4.1).

## Import

```ts
import type { TraversalActionType } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type TraversalActionType =
  | 'cue->tag' // Forward: activate associative tags from active cues
  | 'cuetag->content' // Forward: retrieve content conditioned on (cue, tag)
  | 'content->cuetag' // Reverse: surface new cues/tags from retrieved content
  | 'topic->episode';
```

## See Also

[`ContentLayer`](ContentLayer.md) · [`ContentNode`](ContentNode.md) · [`ConversationDistillationResult`](ConversationDistillationResult.md) · [`CTCGraphSnapshot`](CTCGraphSnapshot.md) · [`CTCTriple`](CTCTriple.md) · [`CueNode`](CueNode.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/reconstruction.ts#L163`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L163)

<!-- END GENERATED -->
