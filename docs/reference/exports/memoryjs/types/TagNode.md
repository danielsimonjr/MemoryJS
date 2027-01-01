[MemoryJS Reference](../../index.md) / [types](index.md) / TagNode

# TagNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/reconstruction.ts:41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L41)

**Usage**

```ts
interface TagNode
```

An associative tag — a short phrase summarising the relational pattern that links a cue to memory content. Tags are the controllable intermediate that lets the agent prune traversal branches before touching expensive content.

## Import

```ts
import type { TagNode } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface TagNode
```

## Public Members

<a id="member-id"></a>
- `id: string` — Stable identifier (normalised tag text).
<a id="member-text"></a>
- `text: string` — Human-readable tag surface form (≤ ~2 words).

## See Also

[`ContentLayer`](ContentLayer.md) · [`ContentNode`](ContentNode.md) · [`ConversationDistillationResult`](ConversationDistillationResult.md) · [`CTCGraphSnapshot`](CTCGraphSnapshot.md) · [`CTCTriple`](CTCTriple.md) · [`CueNode`](CueNode.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/reconstruction.ts#L41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L41)

<!-- END GENERATED -->
