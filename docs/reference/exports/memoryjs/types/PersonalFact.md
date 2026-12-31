[MemoryJS Reference](../../index.md) / [types](index.md) / PersonalFact

# PersonalFact

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/reconstruction.ts:110`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L110)

**Usage**

```ts
interface PersonalFact
```

A person-anchored semantic fact extracted during distillation.

## Import

```ts
import type { PersonalFact } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PersonalFact
```

## Public Members

<a id="member-id"></a>
- `id: string` — Fact id (e.g. `p1`).
<a id="member-text"></a>
- `text: string` — Normalised fact text.
<a id="member-tag"></a>
- `tag: string` — Aspect-level tag (e.g. `preference`, `occupation`).
<a id="member-person"></a>
- `person: string` — The person/entity the fact is about.
<a id="member-origin"></a>
- `origin?: string` — Originating raw sentence id.

## See Also

[`ContentLayer`](ContentLayer.md) · [`ContentNode`](ContentNode.md) · [`ConversationDistillationResult`](ConversationDistillationResult.md) · [`CTCGraphSnapshot`](CTCGraphSnapshot.md) · [`CTCTriple`](CTCTriple.md) · [`CueNode`](CueNode.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/reconstruction.ts#L110`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L110)

<!-- END GENERATED -->
