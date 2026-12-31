[MemoryJS Reference](../../index.md) / [agent](index.md) / MultiAgentMemoryManager

# MultiAgentMemoryManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/MultiAgentMemoryManager.ts:57`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/MultiAgentMemoryManager.ts#L57)

**Usage**

```ts
new MultiAgentMemoryManager(storage, config)
```

Manages memory for multiple AI agents.

## Import

```ts
import { MultiAgentMemoryManager } from '@danielsimonjr/memoryjs';
```

## Details

- Provides agent registration, memory ownership tracking, and visibility controls for multi-agent collaboration scenarios.

## TypeScript Signatures

```ts
class MultiAgentMemoryManager
new MultiAgentMemoryManager(storage: IGraphStorage, config?: MultiAgentConfig): MultiAgentMemoryManager
```

## Public Members

<a id="member-registeragent"></a>
- `registerAgent(agentId: string, metadata: Partial<AgentMetadata>): Promise<AgentMetadata>` — Register a new agent.
<a id="member-unregisteragent"></a>
- `unregisterAgent(agentId: string): Promise<boolean>` — Unregister an agent.
<a id="member-getagent"></a>
- `getAgent(agentId: string): AgentMetadata | undefined` — Get agent metadata by ID.
<a id="member-hasagent"></a>
- `hasAgent(agentId: string): boolean` — Check if an agent is registered.
<a id="member-listagents"></a>
- `listAgents(filter?: { type?: AgentType; minTrustLevel?: number; capability?: string; }): Array<{ id: string; metadata: AgentMetadata; }>` — List all registered agents.
<a id="member-getagentcount"></a>
- `getAgentCount(): number` — Get number of registered agents.
<a id="member-createagentmemory"></a>
- `createAgentMemory(agentId: string, entity: Partial<AgentEntity>): Promise<AgentEntity>` — Create a memory owned by an agent.
<a id="member-getagentmemories"></a>
- `getAgentMemories(ownerAgentId: string, requestingAgentId: string): Promise<AgentEntity[]>` — Get memories owned by one agent that are visible to a requester.
<a id="member-getagentmemoriesprivileged"></a>
- `getAgentMemoriesPrivileged(agentId: string): Promise<AgentEntity[]>` — Privileged administrative dump of every memory owned by an agent.  This method intentionally performs no visibility filtering. Callers must enforce an administrator authorization boundary before invoking it.
<a id="member-getvisiblememories"></a>
- `getVisibleMemories(agentId: string): Promise<AgentEntity[]>` — Get memories visible to an agent.  Includes: - Agent's own memories (any visibility) - Other agents' 'shared' memories - All agents' 'public' memories
<a id="member-transfermemory"></a>
- `transferMemory(memoryName: string, fromAgentId: string, toAgentId: string): Promise<AgentEntity | undefined>` — Transfer memory ownership to another agent.
<a id="member-setmemoryvisibility"></a>
- `setMemoryVisibility(memoryName: string, agentId: string, visibility: MemoryVisibility): Promise<AgentEntity | null>` — Share memory with other agents by changing visibility.
<a id="member-sharememory"></a>
- `shareMemory(memoryName: string, agentId: string): Promise<AgentEntity | null>` — Share a memory with all registered agents.  Convenience method that sets visibility to 'shared'.
<a id="member-makepublic"></a>
- `makePublic(memoryName: string, agentId: string): Promise<AgentEntity | null>` — Make a memory public to all agents (including unregistered).  Convenience method that sets visibility to 'public'.
<a id="member-makeprivate"></a>
- `makePrivate(memoryName: string, agentId: string): Promise<AgentEntity | null>` — Make a memory private to owner only.  Convenience method that sets visibility to 'private'.
<a id="member-filterbyvisibility"></a>
- `filterByVisibility(entities: Entity[], agentId: string): AgentEntity[]` — Filter entities by visibility for a specific agent.  Returns only entities that the agent is allowed to see: - Own memories (any visibility) - 'shared' memories from other agents (if allowCrossAgent) - 'public' memories from other agents (if allowCrossAgent)
<a id="member-ismemoryvisible"></a>
- `isMemoryVisible(memoryName: string, agentId: string): boolean` — Check if a specific memory is visible to an agent.  On a storage that cannot load synchronously (JSONL segment mode, a file read by mmap) and has not loaded yet, this method throws `StorageNotLoadedError`: call `await storage.ensureLoaded()` first.
<a id="member-getvisiblememoriesbytype"></a>
- `getVisibleMemoriesByType(agentId: string, entityType: string): Promise<AgentEntity[]>` — Get memories by type with visibility filtering.
<a id="member-searchvisiblememories"></a>
- `searchVisibleMemories(agentId: string, query: string): Promise<AgentEntity[]>` — Search memories with automatic visibility filtering.  Wraps basic search functionality and filters results based on the requesting agent's visibility permissions.
<a id="member-getsharedmemories"></a>
- `getSharedMemories(agentIds: string[], options?: { entityType?: string; startDate?: string; endDate?: string; }): Promise<AgentEntity[]>` — Get memories shared between two or more agents.
<a id="member-searchcrossagent"></a>
- `searchCrossAgent(requestingAgentId: string, query: string, options?: { agentIds?: string[]; useTrustWeighting?: boolean; trustWeight?: number; entityType?: string; }): Promise<Array<{ memory: AgentEntity; relevanceScore: number; trustScore: number; combinedScore: number; }>>` — Search across multiple agents' visible memories with optional trust weighting.
<a id="member-copymemory"></a>
- `copyMemory(memoryName: string, requestingAgentId: string, options?: { newName?: string; annotation?: string; visibility?: MemoryVisibility; }): Promise<AgentEntity | undefined>` — Copy a shared memory to an agent's private store.  Creates a new entity owned by the requesting agent with source tracking.
<a id="member-recordcrossagentaccess"></a>
- `recordCrossAgentAccess(memoryName: string, requestingAgentId: string, accessType: "view" | "search" | "copy"): void` — Record that an agent accessed another agent's memory.  Used for audit trail when cross-agent access occurs.   On a storage that cannot load synchronously (JSONL segment mode, a file read by mmap) and has not loaded yet, this method throws `StorageNotLoadedError`: call `await storage.ensureLoaded()` first.
<a id="member-getcollaborationstats"></a>
- `getCollaborationStats(agentId: string): Promise<{ sharedMemoryCount: number; publicMemoryCount: number; accessibleFromOthers: number; }>` — Get collaboration statistics between agents.
<a id="member-detectconflicts"></a>
- `detectConflicts(memories?: AgentEntity[]): Promise<ConflictInfo[]>` — Detect conflicts among a set of memories.
<a id="member-resolveconflict"></a>
- `resolveConflict(conflict: ConflictInfo, requestingAgentId: string, strategy?: ConflictStrategy): Promise<ResolutionResult>` — Resolve a conflict using the specified strategy.
<a id="member-mergecrossagent"></a>
- `mergeCrossAgent(memoryNames: string[], targetAgentId: string, options?: { newName?: string; resolveConflicts?: boolean; conflictStrategy?: ConflictStrategy; }): Promise<AgentEntity | undefined>` — Merge memories from multiple agents with trust weighting.  Creates a new merged memory preserving provenance from all sources.
<a id="member-getconflictresolverinstance"></a>
- `getConflictResolverInstance(): ConflictResolver` — Get the conflict resolver instance for advanced operations.
<a id="member-getconfig"></a>
- `getConfig(): Readonly<Required<MultiAgentConfig>>` — Get current configuration.

## Examples

**In[1]:=**
```ts
const manager = new MultiAgentMemoryManager(storage);
await manager.registerAgent('agent_1', { name: 'Assistant', type: 'llm' });
const memory = await manager.createAgentMemory('agent_1', {
  name: 'user_preference',
  observations: ['Likes Italian food'],
});
```
*Not executed during generation.*

## See Also

[`MultiAgentConfig`](MultiAgentConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MultiAgentMemoryManager.ts#L57`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/MultiAgentMemoryManager.ts#L57)

<!-- END GENERATED -->
