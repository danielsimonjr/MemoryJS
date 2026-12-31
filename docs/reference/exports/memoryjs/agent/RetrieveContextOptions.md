[MemoryJS Reference](../../index.md) / [agent](index.md) / RetrieveContextOptions

# RetrieveContextOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/AgentMemoryManager.ts:80`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/AgentMemoryManager.ts#L80)

**Usage**

```ts
interface RetrieveContextOptions
```

Options for `retrieveForContext`. The fields select the memory tiers to read, filter by session, task or keywords, and limit the token budget.

## Import

```ts
import type { RetrieveContextOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RetrieveContextOptions
```

## Public Members

<a id="member-sessionid"></a>
- `sessionId?: string` — *Unverified: no doc comment*
<a id="member-taskid"></a>
- `taskId?: string` — *Unverified: no doc comment*
<a id="member-keywords"></a>
- `keywords?: string[]` — *Unverified: no doc comment*
<a id="member-maxtokens"></a>
- `maxTokens?: number` — *Unverified: no doc comment*
<a id="member-includeworkingmemory"></a>
- `includeWorkingMemory?: boolean` — *Unverified: no doc comment*
<a id="member-includeepisodicrecent"></a>
- `includeEpisodicRecent?: boolean` — *Unverified: no doc comment*
<a id="member-includesemanticrelevant"></a>
- `includeSemanticRelevant?: boolean` — *Unverified: no doc comment*
<a id="member-mustinclude"></a>
- `mustInclude?: string[]` — *Unverified: no doc comment*

## See Also

[`AgentMemoryManager`](AgentMemoryManager.md) · [`CreateMemoryOptions`](CreateMemoryOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/AgentMemoryManager.ts#L80`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/AgentMemoryManager.ts#L80)

<!-- END GENERATED -->
