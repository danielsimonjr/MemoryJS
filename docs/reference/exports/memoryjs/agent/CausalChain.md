[MemoryJS Reference](../../index.md) / [agent](index.md) / CausalChain

# CausalChain

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/causal/CausalReasoner.ts:33`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/causal/CausalReasoner.ts#L33)

**Usage**

```ts
interface CausalChain
```

A single causal chain — sequence of entities + edges + composite score.

## Import

```ts
import type { CausalChain } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CausalChain
```

## Public Members

<a id="member-path"></a>
- `path: string[]` — Ordered entity names from cause to effect.
<a id="member-relations"></a>
- `relations: Relation[]` — Edges traversed (parallel to `path` minus one).
<a id="member-score"></a>
- `score: number` — Composite score = product of per-edge `causalStrength` (defaults to 1 when an edge has no strength annotation). Range [0, 1] for normal inputs; longer chains attenuate.
<a id="member-length"></a>
- `length: number` — Number of hops (= relations.length).

## See Also

[`CausalCycle`](CausalCycle.md) · [`CausalReasoner`](CausalReasoner.md) · [`CausalReasonerConfig`](CausalReasonerConfig.md) · [`CausalRelationType`](CausalRelationType.md) · [`DEFAULT_CAUSAL_RELATION_TYPES`](DEFAULT_CAUSAL_RELATION_TYPES.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/causal/CausalReasoner.ts#L33`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/causal/CausalReasoner.ts#L33)

<!-- END GENERATED -->
