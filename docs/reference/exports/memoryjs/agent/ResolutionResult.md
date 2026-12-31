[MemoryJS Reference](../../index.md) / [agent](index.md) / ResolutionResult

# ResolutionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ConflictResolver.ts:34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConflictResolver.ts#L34)

**Usage**

```ts
interface ResolutionResult
```

Result of conflict resolution.

## Import

```ts
import type { ResolutionResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ResolutionResult
```

## Public Members

<a id="member-resolvedmemory"></a>
- `resolvedMemory: AgentEntity` — Resolved memory
<a id="member-strategy"></a>
- `strategy: ConflictStrategy` — Strategy used
<a id="member-sourcememories"></a>
- `sourceMemories: string[]` — Memories that were merged/resolved
<a id="member-auditentry"></a>
- `auditEntry: string` — Audit trail entry

## See Also

[`ConflictResolver`](ConflictResolver.md) · [`ConflictResolverConfig`](ConflictResolverConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ConflictResolver.ts#L34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConflictResolver.ts#L34)

<!-- END GENERATED -->
