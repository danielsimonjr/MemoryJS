[MemoryJS Reference](../../index.md) / [types](index.md) / DistilledSentence

# DistilledSentence

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/reconstruction.ts:94`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L94)

**Usage**

```ts
interface DistilledSentence
```

A single processed/rewritten dialogue sentence produced by distillation.

## Import

```ts
import type { DistilledSentence } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DistilledSentence
```

## Public Members

<a id="member-id"></a>
- `id: string` — Sentence id (e.g. `D1:1-1`).
<a id="member-text"></a>
- `text: string` — Rewritten, self-contained text (pronouns resolved, time normalised).
<a id="member-tag"></a>
- `tag: string` — Short associative tag (≤ ~2 words).
<a id="member-origin"></a>
- `origin?: string` — Originating raw sentence id.
<a id="member-topics"></a>
- `topics?: string[]` — Topic ids this sentence belongs to.
<a id="member-time"></a>
- `time?: string` — ISO `YYYY-MM-DD` timestamp.

## See Also

[`ContentLayer`](ContentLayer.md) · [`ContentNode`](ContentNode.md) · [`ConversationDistillationResult`](ConversationDistillationResult.md) · [`CTCGraphSnapshot`](CTCGraphSnapshot.md) · [`CTCTriple`](CTCTriple.md) · [`CueNode`](CueNode.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/reconstruction.ts#L94`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L94)

<!-- END GENERATED -->
