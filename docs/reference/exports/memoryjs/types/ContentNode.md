[MemoryJS Reference](../../index.md) / [types](index.md) / ContentNode

# ContentNode

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/reconstruction.ts:49`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L49)

**Usage**

```ts
interface ContentNode
```

A memory content node — an episode, a semantic fact, or a topic abstraction.

## Import

```ts
import type { ContentNode } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ContentNode
```

## Public Members

<a id="member-id"></a>
- `id: string` — Stable identifier (e.g. `e1`, `s2`, `t3`).
<a id="member-layer"></a>
- `layer: ContentLayer` — Which multi-granular layer this content belongs to.
<a id="member-text"></a>
- `text: string` — The content text (episode description, fact, or topic summary).
<a id="member-timestamp"></a>
- `timestamp?: string` — ISO `YYYY-MM-DD` conversation timestamp (episodic layer).
<a id="member-topicids"></a>
- `topicIds?: string[]` — Topic ids this episode belongs to (episodic → topic links).
<a id="member-person"></a>
- `person?: string` — Entity-level anchor for semantic content (the person/subject the fact is about).
<a id="member-origin"></a>
- `origin?: string` — Free-form provenance (e.g. originating dialogue id).
<a id="member-entityname"></a>
- `entityName?: string` — Name of the persisted MemoryJS entity backing this content node, set when the graph is bridged to the live store (episodic→`EpisodicMemoryManager` timeline, semantic→entity/observation graph, topic→topic entity). Absent when running the self-contained in-memory graph.

## See Also

[`ContentLayer`](ContentLayer.md) · [`ConversationDistillationResult`](ConversationDistillationResult.md) · [`CTCGraphSnapshot`](CTCGraphSnapshot.md) · [`CTCTriple`](CTCTriple.md) · [`CueNode`](CueNode.md) · [`DialogueTurn`](DialogueTurn.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/reconstruction.ts#L49`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L49)

<!-- END GENERATED -->
