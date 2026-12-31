[MemoryJS Reference](../../index.md) / [agent](index.md) / WorkingMemoryManager

# WorkingMemoryManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/WorkingMemoryManager.ts:157`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/WorkingMemoryManager.ts#L157)

**Usage**

```ts
new WorkingMemoryManager(storage, config)
```

Manages session-scoped working memories with TTL expiration.

## Import

```ts
import { WorkingMemoryManager } from '@danielsimonjr/memoryjs';
```

## Details

- Working memories are short-term, temporary memories tied to a specific session. They automatically expire after a configurable TTL period. This is the primary interface for creating and managing temporary memories during active conversations.
- Key features: - Session-scoped memory isolation - Configurable TTL (default 24 hours) - Max memories per session limit - Efficient session index for O(1) lookups - Automatic expiration cleanup

## TypeScript Signatures

```ts
class WorkingMemoryManager
new WorkingMemoryManager(storage: IGraphStorage, config?: WorkingMemoryConfig): WorkingMemoryManager
```

## Public Members

<a id="member-lastdeniedbypolicy"></a>
- `lastDeniedByPolicy: readonly string[]` — The expired memories that the last {@link clearExpired} call kept because the governance policy denied their delete. Empty when the policy denied nothing.
<a id="member-createworkingmemory"></a>
- `createWorkingMemory(sessionId: string, content: string, options?: WorkingMemoryOptions): Promise<AgentEntity>` — Create a new working memory for a session.  Creates an AgentEntity with memoryType='working' that will automatically expire after the TTL period. The memory is associated with the given session and tracked in the session index for efficient retrieval.
<a id="member-getsessionmemories"></a>
- `getSessionMemories(sessionId: string, filter?: SessionMemoryFilter): Promise<AgentEntity[]>` — Get all working memories for a session.  Returns working memories associated with the given session, optionally filtered by various criteria. Uses an in-memory index for efficient lookups.
<a id="member-clearexpired"></a>
- `clearExpired(): Promise<number>` — Clear all expired working memories.  Scans all working memories and removes those where expiresAt < now. Also removes any relations involving the expired entities.
<a id="member-extendttl"></a>
- `extendTTL(entityNames: string[], additionalHours: number): Promise<void>` — Extend TTL for specified working memories.  Adds additional time to the expiration of the specified memories. If a memory has already expired, its TTL is extended from the current time.
<a id="member-markforpromotion"></a>
- `markForPromotion(entityName: string, options?: PromotionMarkOptions): Promise<void>` — Mark a memory for promotion consideration.  Sets the markedForPromotion flag to true, indicating this memory should be considered for promotion to long-term storage.
<a id="member-getpromotioncandidates"></a>
- `getPromotionCandidates(sessionId: string, criteria?: PromotionCriteria): Promise<AgentEntity[]>` — Get memories that are candidates for promotion.  Returns working memories for the session that either: - Are marked for promotion, or - Meet auto-promotion thresholds (if autoPromote is enabled)  Candidates are sorted by priority (higher = promoted sooner).
<a id="member-promotememory"></a>
- `promoteMemory(entityName: string, targetType?: "episodic" | "semantic"): Promise<PromotionResult>` — Promote a working memory to long-term storage.  Converts the memory from working to episodic or semantic type. Clears TTL-related fields and sets promotion tracking metadata.
<a id="member-confirmmemory"></a>
- `confirmMemory(entityName: string, confidenceBoost?: number): Promise<ConfirmationResult>` — Increment confirmation count for a working memory.  May trigger auto-promotion if enabled and thresholds are met. This is the primary way to strengthen memories during conversations.
<a id="member-getconfig"></a>
- `getConfig(): Readonly<WorkingMemoryConfig>` — Get current configuration.
<a id="member-getsessioncount"></a>
- `getSessionCount(): number` — Get the current session index size.
<a id="member-getsessionmemorycount"></a>
- `getSessionMemoryCount(sessionId: string): number` — Get memory count for a specific session.

## Examples

**In[1]:=**
```ts
const wmm = new WorkingMemoryManager(storage);

// Create a working memory
const memory = await wmm.createWorkingMemory(
  'session_123',
  'User prefers budget hotels under $100/night'
);

// Get all memories for session
const memories = await wmm.getSessionMemories('session_123');

// Extend TTL for important memories
await wmm.extendTTL([memory.name], 48);

// Clean up expired memories
const cleared = await wmm.clearExpired();
```
*Not executed during generation.*

## See Also

[`ConfirmationResult`](ConfirmationResult.md) · [`PromotionCriteria`](PromotionCriteria.md) · [`PromotionMarkOptions`](PromotionMarkOptions.md) · [`PromotionResult`](PromotionResult.md) · [`SessionMemoryFilter`](SessionMemoryFilter.md) · [`WorkingMemoryConfig`](WorkingMemoryConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/WorkingMemoryManager.ts#L157`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/WorkingMemoryManager.ts#L157)

<!-- END GENERATED -->
