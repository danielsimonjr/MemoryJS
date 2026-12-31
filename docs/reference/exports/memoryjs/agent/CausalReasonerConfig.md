[MemoryJS Reference](../../index.md) / [agent](index.md) / CausalReasonerConfig

# CausalReasonerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/causal/CausalReasoner.ts:57`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/causal/CausalReasoner.ts#L57)

**Usage**

```ts
interface CausalReasonerConfig
```

Options for {@link CausalReasoner}.

## Import

```ts
import type { CausalReasonerConfig } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface CausalReasonerConfig
```

## Public Members

<a id="member-causaltypes"></a>
- `causalTypes?: readonly CausalRelationType[]` — Relation types to treat as causal (default: DEFAULT_CAUSAL_RELATION_TYPES).
<a id="member-maxdepth"></a>
- `maxDepth?: number` — Maximum path length for chain searches (default: 6).

## See Also

[`CausalChain`](CausalChain.md) · [`CausalCycle`](CausalCycle.md) · [`CausalReasoner`](CausalReasoner.md) · [`CausalRelationType`](CausalRelationType.md) · [`DEFAULT_CAUSAL_RELATION_TYPES`](DEFAULT_CAUSAL_RELATION_TYPES.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/causal/CausalReasoner.ts#L57`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/causal/CausalReasoner.ts#L57)

<!-- END GENERATED -->
