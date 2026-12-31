[MemoryJS Reference](../../index.md) / [agent](index.md) / CreateMemoryOptions

# CreateMemoryOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/AgentMemoryManager.ts:67`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/AgentMemoryManager.ts#L67)

**Usage**

```ts
interface CreateMemoryOptions
```

Options for `createMemory`. The session id and content are required. The other fields set importance, expiry, owner and visibility.

## Import

```ts
import type { CreateMemoryOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface CreateMemoryOptions
```

## Public Members

<a id="member-sessionid"></a>
- `sessionId: string` — *Unverified: no doc comment*
<a id="member-content"></a>
- `content: string` — *Unverified: no doc comment*
<a id="member-importance"></a>
- `importance?: number` — *Unverified: no doc comment*
<a id="member-taskid"></a>
- `taskId?: string` — *Unverified: no doc comment*
<a id="member-ttlhours"></a>
- `ttlHours?: number` — *Unverified: no doc comment*
<a id="member-agentid"></a>
- `agentId?: string` — *Unverified: no doc comment*
<a id="member-visibility"></a>
- `visibility?: MemoryVisibility` — *Unverified: no doc comment*

## See Also

[`AgentMemoryManager`](AgentMemoryManager.md) · [`RetrieveContextOptions`](RetrieveContextOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/AgentMemoryManager.ts#L67`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/AgentMemoryManager.ts#L67)

<!-- END GENERATED -->
