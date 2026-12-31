[MemoryJS Reference](../../index.md) / [types](index.md) / ContextProfile

# ContextProfile

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:40`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L40)

**Usage**

```ts
type ContextProfile
```

Named context profiles that tune retrieval strategy based on task type.

## Import

```ts
import type { ContextProfile } from '@danielsimonjr/memoryjs';
```

## Details

- S10: definition lives here (types layer) because both this module and `agent/ContextProfileManager.ts` reference it; the manager re-exports it from its original location for backwards compatibility.
- default: Balanced weights for general use - planning: Optimizes for decisions, patterns, and semantic knowledge - incident: Optimizes for recency and errors/failures - handoff: Optimizes for session continuity and context - review: Balanced with high context weight for retrospectives - lookup: For short factual questions (who, which, when, where) - synthesis: For why and how questions - auto: Automatically inferred from query text

## TypeScript Signatures

```ts
type ContextProfile =
  | 'default'
  | 'planning'
  | 'incident'
  | 'handoff'
  | 'review'
  | 'lookup'
  | 'synthesis'
  | 'auto';
```

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L40`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L40)

<!-- END GENERATED -->
