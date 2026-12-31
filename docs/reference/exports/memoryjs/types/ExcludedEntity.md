[MemoryJS Reference](../../index.md) / [types](index.md) / ExcludedEntity

# ExcludedEntity

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2462`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L2462)

**Usage**

```ts
interface ExcludedEntity
```

Entity excluded from context package with reason.

## Import

```ts
import type { ExcludedEntity } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ExcludedEntity
```

## Public Members

<a id="member-entity"></a>
- `entity: AgentEntity` — The excluded entity
<a id="member-reason"></a>
- `reason: "budget_exceeded" | "low_salience" | "filtered" | "slot_limit"` — Why it was excluded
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
- Source [`src/types/agent-memory.ts#L2462`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L2462)

<!-- END GENERATED -->
