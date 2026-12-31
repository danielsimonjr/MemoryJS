[MemoryJS Reference](../../index.md) / [agent](index.md) / CausalReasoner

# CausalReasoner

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/causal/CausalReasoner.ts:83`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/causal/CausalReasoner.ts#L83)

**Usage**

```ts
new CausalReasoner(traversal, config)
```

Finds causal chains, effects and cycles in the graph.

## Import

```ts
import { CausalReasoner } from '@danielsimonjr/memoryjs';
```

## Details

- Follows only the configured causal relation types. Scores each chain by the product of the `causalStrength` metadata on its edges.

## TypeScript Signatures

```ts
class CausalReasoner
new CausalReasoner(traversal: GraphTraversal, config?: CausalReasonerConfig): CausalReasoner
```

## Public Members

<a id="member-findcauses"></a>
- `findCauses(effectEntityName: string, candidateCauses: string[], maxDepth?: number): Promise<CausalChain[]>` — Find all causal chains ending at `effectEntityName`. Searches for paths from any node to `effectEntityName` along causal edges. In practice we delegate to `findAllPaths` per candidate cause; for unbounded discovery the caller should layer their own seed selection.  Returns an empty array when no causal chain reaches the target. Each chain's `score` is the product of `causalStrength` annotations on its relations (defaults to 1 per edge when missing).
<a id="member-findeffects"></a>
- `findEffects(causeEntityName: string, candidateEffects: string[], maxDepth?: number): Promise<CausalChain[]>` — Find all causal chains starting at `causeEntityName` and reaching any of `candidateEffects`. Symmetric counterpart to `findCauses`.
<a id="member-counterfactual"></a>
- `counterfactual(scenario: { seed: string; removeFrom: string; removeTo: string; predict: string; maxDepth?: number; }): Promise<CausalChain[]>` — Counterfactual: "what changes if we remove edge `(removeFrom → removeTo)` and ask whether `predict` is still reachable from `seed`?" Returns chains from `seed` to `predict` that DO NOT use the removed edge. Compare against the unfiltered `findEffects` result to see which chains the removal kills.  Pure: does not mutate the underlying graph or storage.
<a id="member-detectcycles"></a>
- `detectCycles(seed: string, maxDepth?: number): CausalCycle[]` — Detect cycles in the causal subgraph rooted at `seed`. Returns each cycle as a list of entity names (with the repeating node at both ends) plus the edges that close the loop.  **Caveat**: treats `prevents` as a directed causal edge, NOT as a negation. A `prevents`→`enables`→`prevents` triangle WILL show up as a cycle. Document explicitly so callers don't misinterpret.  Cycle detection here is a depth-bounded DFS rather than full Tarjan SCC — sufficient for sparse causal graphs at hop counts ≤ 6, but may double-report cycles that share edges. Filter by `cycle[0]` sort-then-stringify if exact dedup is needed.

## See Also

[`CausalChain`](CausalChain.md) · [`CausalCycle`](CausalCycle.md) · [`CausalReasonerConfig`](CausalReasonerConfig.md) · [`CausalRelationType`](CausalRelationType.md) · [`DEFAULT_CAUSAL_RELATION_TYPES`](DEFAULT_CAUSAL_RELATION_TYPES.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/causal/CausalReasoner.ts#L83`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/causal/CausalReasoner.ts#L83)

<!-- END GENERATED -->
