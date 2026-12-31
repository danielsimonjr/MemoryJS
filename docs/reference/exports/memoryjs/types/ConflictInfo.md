[MemoryJS Reference](../../index.md) / [types](index.md) / ConflictInfo

# ConflictInfo

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:374`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L374)

**Usage**

```ts
interface ConflictInfo
```

Information about a detected memory conflict.

## Import

```ts
import type { ConflictInfo } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ConflictInfo
```

## Public Members

<a id="member-primarymemory"></a>
- `primaryMemory: string` — Primary memory in the conflict
<a id="member-conflictingmemories"></a>
- `conflictingMemories: string[]` — Conflicting memory names
<a id="member-detectionmethod"></a>
- `detectionMethod: "manual" | "negation" | "similarity"` — How conflict was detected
<a id="member-similarityscore"></a>
- `similarityScore?: number` — Similarity score between memories (0-1)
<a id="member-suggestedstrategy"></a>
- `suggestedStrategy: ConflictStrategy` — Suggested resolution strategy
<a id="member-detectedat"></a>
- `detectedAt: string` — Timestamp when conflict was detected

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L374`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L374)

<!-- END GENERATED -->
