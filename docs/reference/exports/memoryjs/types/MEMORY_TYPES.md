[MemoryJS Reference](../../index.md) / [types](index.md) / MEMORY_TYPES

# MEMORY_TYPES

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:171`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L171)

**Usage**

```ts
MEMORY_TYPES
```

Single source of truth for the set of memory-type slots. `MemoryType` is derived from this tuple, and runtime guards (`isAgentEntity`) check membership against it — so adding a slot here updates the type, the guard, and every drift-guard test in one edit. Previously the union and the `isAgentEntity` allowlist were hand-maintained separately and fell out of sync twice ('plan', 'reflection').

## Import

```ts
import { MEMORY_TYPES } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
const MEMORY_TYPES: readonly ["working", "episodic", "semantic", "procedural", "prospective", "failure", "plan", "reflection", "heuristic", "exclusion", "decision", "project_context", "tool_affordance", ... 7 more ..., "learning_trace"]
```

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L171`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L171)

<!-- END GENERATED -->
