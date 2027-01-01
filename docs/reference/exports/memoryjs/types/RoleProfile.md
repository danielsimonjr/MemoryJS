[MemoryJS Reference](../../index.md) / [types](index.md) / RoleProfile

# RoleProfile

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:138`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L138)

**Usage**

```ts
interface RoleProfile
```

A role profile encapsulates salience weight overrides and context window budget percentages optimised for a specific agent role.

## Import

```ts
import type { RoleProfile } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RoleProfile
```

## Public Members

<a id="member-role"></a>
- `role: AgentRole` — Unique role identifier
<a id="member-label"></a>
- `label: string` — Human-readable label
<a id="member-salienceconfig"></a>
- `salienceConfig: SalienceEngineConfig` — Salience engine weight overrides for this role
<a id="member-contextconfig"></a>
- `contextConfig: ContextWindowManagerConfig` — Context window budget overrides for this role

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L138`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L138)

<!-- END GENERATED -->
