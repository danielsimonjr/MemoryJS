[MemoryJS Reference](../../index.md) / [agent](index.md) / MemoryDistiller

# MemoryDistiller

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/reconstruction/MemoryDistiller.ts:131`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/reconstruction/MemoryDistiller.ts#L131)

**Usage**

```ts
new MemoryDistiller(llm, config)
```

Turns raw dialogue turns into Cue-Tag-Content graph elements.

## Import

```ts
import { MemoryDistiller } from '@danielsimonjr/memoryjs';
```

## Details

- Uses the LLM prompts when a provider is available. Otherwise uses deterministic heuristics.

## TypeScript Signatures

```ts
class MemoryDistiller
new MemoryDistiller(llm?: LLMProvider, config?: MemoryDistillerConfig): MemoryDistiller
```

## Public Members

<a id="member-distill"></a>
- `distill(turns: DialogueTurn[]): Promise<ConversationDistillationResult>` — Run the full distillation pipeline over a dialogue.
<a id="member-buildgraph"></a>
- `buildGraph(result: ConversationDistillationResult, graph?: CueTagContentGraph): CueTagContentGraph` — Build (or extend) a {@link CueTagContentGraph} from a distillation result. Episodic, semantic and topic layers are populated in one pass.

## See Also

[`extractJson`](extractJson.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/reconstruction/MemoryDistiller.ts#L131`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/reconstruction/MemoryDistiller.ts#L131)

<!-- END GENERATED -->
