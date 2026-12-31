[MemoryJS Reference](../../index.md) / [types](index.md) / MemoryVisibility

# MemoryVisibility

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:214`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L214)

**Usage**

```ts
type MemoryVisibility
```

Memory visibility for multi-agent scenarios.

## Import

```ts
import type { MemoryVisibility } from '@danielsimonjr/memoryjs';
```

## Details

- private: Only owning agent can access
- team: Agents in the same team can access
- org: Agents in the same organisation can access
- shared: Any registered agent can access
- public: All agents can access

### TypeScript signatures

```ts
type MemoryVisibility = 'private' | 'team' | 'org' | 'shared' | 'public';
```

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L214`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L214)

<!-- END GENERATED -->
