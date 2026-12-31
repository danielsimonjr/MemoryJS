[MemoryJS Reference](../../index.md) / [agent](index.md) / WeightedTurn

# WeightedTurn

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/MemoryBackend.ts:98`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/MemoryBackend.ts#L98)

**Usage**

```ts
interface WeightedTurn
```

Result row returned by `get_weighted`: a turn plus its decay-weighted score.

## Import

```ts
import type { WeightedTurn } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface WeightedTurn
```

## Public Members

<a id="member-turn"></a>
- `turn: MemoryTurn` — *Unverified: no doc comment*
<a id="member-score"></a>
- `score: number` — PRD effective importance × recency × overlap. Higher = more relevant.

## See Also

[`GetWeightedOptions`](GetWeightedOptions.md) · [`IMemoryBackend`](IMemoryBackend.md) · [`MemoryTurn`](MemoryTurn.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MemoryBackend.ts#L98`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/MemoryBackend.ts#L98)

<!-- END GENERATED -->
