[MemoryJS Reference](../../index.md) / [types](index.md) / AccessContext

# AccessContext

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:749`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L749)

**Usage**

```ts
interface AccessContext
```

Context provided when recording a memory access. Used to track how and why a memory was retrieved.

## Import

```ts
import type { AccessContext } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AccessContext
```

## Public Members

<a id="member-sessionid"></a>
- `sessionId?: string` — Session ID during which access occurred
<a id="member-taskid"></a>
- `taskId?: string` — Task ID associated with access
<a id="member-querycontext"></a>
- `queryContext?: string` — Search query that triggered this access
<a id="member-retrievalmethod"></a>
- `retrievalMethod?: "direct" | "search" | "traversal"` — How the memory was retrieved

## See Also

[`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md) · [`AgentRole`](AgentRole.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L749`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L749)

<!-- END GENERATED -->
