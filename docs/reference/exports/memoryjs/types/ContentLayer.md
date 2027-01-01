[MemoryJS Reference](../../index.md) / [types](index.md) / ContentLayer

# ContentLayer

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/reconstruction.ts:26`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L26)

**Usage**

```ts
type ContentLayer
```

Multi-granular memory layers (paper §3.2).

## Import

```ts
import type { ContentLayer } from '@danielsimonjr/memoryjs';
```

## Details

- `episodic` — event-specific units grounded in a particular time/context.
- `semantic` — stable knowledge (attributes, preferences, facts) anchored to an entity-level cue via an aspect-level tag.
- `topic` — higher-level abstractions summarising recurring patterns across a coherent set of episodes.

### TypeScript signatures

```ts
type ContentLayer = 'episodic' | 'semantic' | 'topic';
```

## See Also

[`ContentNode`](ContentNode.md) · [`ConversationDistillationResult`](ConversationDistillationResult.md) · [`CTCGraphSnapshot`](CTCGraphSnapshot.md) · [`CTCTriple`](CTCTriple.md) · [`CueNode`](CueNode.md) · [`DialogueTurn`](DialogueTurn.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/reconstruction.ts#L26`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L26)

<!-- END GENERATED -->
