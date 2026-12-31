[MemoryJS Reference](../../index.md) / [types](index.md) / ReconstructionOptions

# ReconstructionOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/reconstruction.ts:198`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L198)

**Usage**

```ts
interface ReconstructionOptions
```

Tunables for the reconstruction loop.

## Import

```ts
import type { ReconstructionOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ReconstructionOptions
```

## Public Members

<a id="member-maxsteps"></a>
- `maxSteps?: number` — Max reasoning turns `T` (paper caps at 8). Default 8.
<a id="member-perstepbudget"></a>
- `perStepBudget?: number` — Max content nodes routed per step (per-turn retrieval budget `K`). Default 10.
<a id="member-evidencetarget"></a>
- `evidenceTarget?: number` — Stop once this many distinct evidence items are accumulated. Default 12.

## See Also

[`ContentLayer`](ContentLayer.md) · [`ContentNode`](ContentNode.md) · [`ConversationDistillationResult`](ConversationDistillationResult.md) · [`CTCGraphSnapshot`](CTCGraphSnapshot.md) · [`CTCTriple`](CTCTriple.md) · [`CueNode`](CueNode.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/reconstruction.ts#L198`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/reconstruction.ts#L198)

<!-- END GENERATED -->
