[MemoryJS Reference](../../index.md) / [types](index.md) / SessionOutcome

# SessionOutcome

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:346`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L346)

**Usage**

```ts
type SessionOutcome
```

Outcome of a completed session.

## Import

```ts
import type { SessionOutcome } from '@danielsimonjr/memoryjs';
```

## Details

- success: Session achieved its goal
- failure: Session failed to achieve its goal
- partial: Session partially achieved its goal
- unknown: Session outcome could not be determined

### TypeScript signatures

```ts
type SessionOutcome = 'success' | 'failure' | 'partial' | 'unknown';
```

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L346`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L346)

<!-- END GENERATED -->
