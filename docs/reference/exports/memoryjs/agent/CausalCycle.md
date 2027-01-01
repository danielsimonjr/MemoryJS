[MemoryJS Reference](../../index.md) / [agent](index.md) / CausalCycle

# CausalCycle

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/causal/CausalReasoner.ts:49`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/causal/CausalReasoner.ts#L49)

**Usage**

```ts
interface CausalCycle
```

A detected causal cycle (entity name appears more than once).

## Import

```ts
import type { CausalCycle } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CausalCycle
```

## Public Members

<a id="member-cycle"></a>
- `cycle: string[]` — Entity names making up the cycle, with the repeated entity at both ends.
<a id="member-relations"></a>
- `relations: Relation[]` — Edges in the cycle.

## See Also

[`CausalChain`](CausalChain.md) · [`CausalReasoner`](CausalReasoner.md) · [`CausalReasonerConfig`](CausalReasonerConfig.md) · [`CausalRelationType`](CausalRelationType.md) · [`DEFAULT_CAUSAL_RELATION_TYPES`](DEFAULT_CAUSAL_RELATION_TYPES.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/causal/CausalReasoner.ts#L49`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/causal/CausalReasoner.ts#L49)

<!-- END GENERATED -->
