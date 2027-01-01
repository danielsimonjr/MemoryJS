[MemoryJS Reference](../../index.md) / [types](index.md) / ReconstructionDistillationResult

# ReconstructionDistillationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/reconstruction.ts:124`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L124)

**Usage**

```ts
interface ReconstructionDistillationResult
```

Result of running the LLM distillation pipeline over a dialogue.

## Import

```ts
import type { ReconstructionDistillationResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ReconstructionDistillationResult
```

## Public Members

<a id="member-conversationtime"></a>
- `conversationTime?: string` — Conversation reference date (ISO `YYYY-MM-DD`).
<a id="member-sentences"></a>
- `sentences: DistilledSentence[]` — Rewritten episodic sentences.
<a id="member-topics"></a>
- `topics: Record<string, string>` — topic-id → topic description.
<a id="member-personalfacts"></a>
- `personalFacts: PersonalFact[]` — Extracted person-anchored semantic facts.
<a id="member-keywords"></a>
- `keywords: Record<string, string[]>` — sentence-id → extracted cue surface forms.
<a id="member-tokenusage"></a>
- `tokenUsage?: { input: number; output: number; approximate: boolean; }` — R5: LLM token usage for this distillation run. Present only when the LLM path was actually invoked. `approximate: true` marks counts derived from the chars/4 heuristic (the base LLMProvider surface returns no usage); exact counts come from providers that expose `getLastUsage()`.

## See Also

[`ContentLayer`](ContentLayer.md) · [`ContentNode`](ContentNode.md) · [`ConversationDistillationResult`](ConversationDistillationResult.md) · [`CTCGraphSnapshot`](CTCGraphSnapshot.md) · [`CTCTriple`](CTCTriple.md) · [`CueNode`](CueNode.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/reconstruction.ts#L124`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L124)

<!-- END GENERATED -->
