[MemoryJS Reference](../../index.md) / [agent](index.md) / GetWeightedOptions

# GetWeightedOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/MemoryBackend.ts:105`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/MemoryBackend.ts#L105)

**Usage**

```ts
interface GetWeightedOptions
```

Options for `get_weighted` retrieval.

## Import

```ts
import type { GetWeightedOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface GetWeightedOptions
```

## Public Members

<a id="member-limit"></a>
- `limit?: number` — Maximum rows to return. Default backend-defined (typically 10).
<a id="member-threshold"></a>
- `threshold?: number` — Score floor — turns scoring below this are pruned from the result set. Distinct from the legacy `MEMORY_DECAY_MIN_IMPORTANCE` (storage clamp); this is a retrieval filter. Defaults to backend's `min_importance_threshold` config.

## See Also

[`IMemoryBackend`](IMemoryBackend.md) · [`MemoryTurn`](MemoryTurn.md) · [`WeightedTurn`](WeightedTurn.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MemoryBackend.ts#L105`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/MemoryBackend.ts#L105)

<!-- END GENERATED -->
