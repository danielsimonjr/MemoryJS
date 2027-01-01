[MemoryJS Reference](../../index.md) / [types](index.md) / ReconstructionResult

# ReconstructionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/reconstruction.ts:182`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L182)

**Usage**

```ts
interface ReconstructionResult
```

Final output of an active reconstruction run (Algorithm 1).

## Import

```ts
import type { ReconstructionResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ReconstructionResult
```

## Public Members

<a id="member-query"></a>
- `query: string` — The query that was reconstructed against.
<a id="member-answer"></a>
- `answer?: string` — Final answer, when an answering policy is supplied.
<a id="member-confidence"></a>
- `confidence?: number` — Confidence in `[0, 1]`, when available.
<a id="member-evidence"></a>
- `evidence: ContentNode[]` — Accumulated evidence (the reconstructed context `H`).
<a id="member-trajectory"></a>
- `trajectory: TraversalStep[]` — The step-by-step traversal trajectory.
<a id="member-stoppedearly"></a>
- `stoppedEarly: boolean` — Whether the loop stopped on a satisfied stopping condition (vs. budget).

## See Also

[`ContentLayer`](ContentLayer.md) · [`ContentNode`](ContentNode.md) · [`ConversationDistillationResult`](ConversationDistillationResult.md) · [`CTCGraphSnapshot`](CTCGraphSnapshot.md) · [`CTCTriple`](CTCTriple.md) · [`CueNode`](CueNode.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/reconstruction.ts#L182`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L182)

<!-- END GENERATED -->
