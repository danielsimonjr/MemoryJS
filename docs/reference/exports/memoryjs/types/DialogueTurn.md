[MemoryJS Reference](../../index.md) / [types](index.md) / DialogueTurn

# DialogueTurn

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/reconstruction.ts:149`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L149)

**Usage**

```ts
interface DialogueTurn
```

Raw dialogue input accepted by the distiller.

## Import

```ts
import type { DialogueTurn } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DialogueTurn
```

## Public Members

<a id="member-id"></a>
- `id: string` — Stable id for the turn (e.g. `D1:1`).
<a id="member-speaker"></a>
- `speaker?: string` — Speaker name, if known.
<a id="member-text"></a>
- `text: string` — Raw utterance text.
<a id="member-timestamp"></a>
- `timestamp?: string` — ISO timestamp for the turn, if known.

## See Also

[`ContentLayer`](ContentLayer.md) · [`ContentNode`](ContentNode.md) · [`ConversationDistillationResult`](ConversationDistillationResult.md) · [`CTCGraphSnapshot`](CTCGraphSnapshot.md) · [`CTCTriple`](CTCTriple.md) · [`CueNode`](CueNode.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/reconstruction.ts#L149`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L149)

<!-- END GENERATED -->
