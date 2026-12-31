[MemoryJS Reference](../../index.md) / [types](index.md) / TraversalStep

# TraversalStep

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/reconstruction.ts:170`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L170)

**Usage**

```ts
interface TraversalStep
```

One executed traversal action and the candidates it produced.

## Import

```ts
import type { TraversalStep } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface TraversalStep
```

## Public Members

<a id="member-step"></a>
- `step: number` — 0-based reconstruction step index.
<a id="member-actions"></a>
- `actions: TraversalActionType[]` — The action(s) the policy selected this step.
<a id="member-routed"></a>
- `routed: ContentNode[]` — Content nodes routed into the reconstructed context this step.
<a id="member-rationale"></a>
- `rationale?: string` — Short rationale for the step (policy- or LLM-supplied).

## See Also

[`ContentLayer`](ContentLayer.md) · [`ContentNode`](ContentNode.md) · [`ConversationDistillationResult`](ConversationDistillationResult.md) · [`CTCGraphSnapshot`](CTCGraphSnapshot.md) · [`CTCTriple`](CTCTriple.md) · [`CueNode`](CueNode.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/reconstruction.ts#L170`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L170)

<!-- END GENERATED -->
