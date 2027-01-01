[MemoryJS Reference](../../index.md) / [types](index.md) / ExcludedEntity

# ExcludedEntity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2462`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2462)

**Usage**

```ts
interface ExcludedEntity
```

Entity excluded from context package with reason.

## Import

```ts
import type { ExcludedEntity } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ExcludedEntity
```

## Public Members

<a id="member-entity"></a>
- `entity: AgentEntity` — The excluded entity
<a id="member-reason"></a>
- `reason: "budget_exceeded" | "filtered" | "low_salience" | "slot_limit"` — Why it was excluded
<a id="member-tokens"></a>
- `tokens: number` — Estimated tokens for this entity
<a id="member-salience"></a>
- `salience?: number` — Salience score at time of exclusion

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2462`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2462)

<!-- END GENERATED -->
