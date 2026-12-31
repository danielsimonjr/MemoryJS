[MemoryJS Reference](../../index.md) / [types](index.md) / ConflictStrategy

# ConflictStrategy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:363`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L363)

**Usage**

```ts
type ConflictStrategy
```

Strategy for resolving conflicts between memories from different agents.

## Import

```ts
import type { ConflictStrategy } from '@danielsimonjr/memoryjs';
```

## Details

- most_recent: Use the memory with most recent lastModified
- highest_confidence: Use the memory with highest confidence score
- most_confirmations: Use the memory with most confirmations
- trusted_agent: Use the memory from agent with highest trustLevel
- trust_level: Use the memory with highest categorical `TrustLevel` (ground-truth > verified > inferred > unverified); recency tiebreak
- merge_all: Combine observations from all conflicting memories

### TypeScript signatures

```ts
type ConflictStrategy =
  | 'most_recent'
  | 'highest_confidence'
  | 'most_confirmations'
  | 'trusted_agent'
  | 'trust_level'
  | 'merge_all';
```

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L363`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L363)

<!-- END GENERATED -->
