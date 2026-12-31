[MemoryJS Reference](../../index.md) / [agent](index.md) / WorkThreadManager

# WorkThreadManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/WorkThreadManager.ts:149`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/WorkThreadManager.ts#L149)

**Usage**

```ts
new WorkThreadManager(storage)
```

Manages work thread lifecycle and coordination.

## Import

```ts
import { WorkThreadManager } from '@danielsimonjr/memoryjs';
```

## Details

- Work threads are persisted as entities in the knowledge graph with relations representing parent-child and blocking dependencies.

## TypeScript Signatures

```ts
class WorkThreadManager
new WorkThreadManager(storage: IGraphStorage): WorkThreadManager
```

## Public Members

<a id="member-load"></a>
- `load(): Promise<number>` — Load existing work threads from storage into memory.  Scans the graph for entities with entityType 'work_thread' and rehydrates the in-memory Map from their scalar observation lines, deriving `parentId` / `blockedBy` from `child_of` / `blocked_by` relations. Must be called after construction to restore state from a previous session.  **Side effect (auto-migration):** threads still stored in the legacy single-JSON-observation shape are decoded with the legacy decoder and rewritten in place to the decomposed shape (scalar lines + relations) before returning.
<a id="member-create"></a>
- `create(title: string, options?: CreateWorkThreadOptions): Promise<WorkThread>` — Create a new work thread.
<a id="member-claim"></a>
- `claim(threadId: string, agentId: string): Promise<WorkThread>` — Claim a thread by setting its owner and transitioning to active.
<a id="member-release"></a>
- `release(threadId: string): Promise<WorkThread>` — Release a thread by removing its owner and transitioning back to open.
<a id="member-complete"></a>
- `complete(threadId: string): Promise<WorkThread>` — Complete a thread (terminal state).
<a id="member-cancel"></a>
- `cancel(threadId: string): Promise<WorkThread>` — Cancel a thread (terminal state).
<a id="member-block"></a>
- `block(threadId: string, blockedBy: string[]): Promise<WorkThread>` — Block a thread with dependencies on other threads.
<a id="member-unblock"></a>
- `unblock(threadId: string): Promise<WorkThread>` — Unblock a thread if all blocking threads are resolved.  Transitions to 'active' if the thread has an owner, or 'open' if not.
<a id="member-get"></a>
- `get(threadId: string): WorkThread | undefined` — Get a thread by ID.  On a storage that cannot load synchronously (JSONL segment mode, a file read by mmap) and has not loaded yet, this method throws `StorageNotLoadedError`: call `await storage.ensureLoaded()` first.
<a id="member-list"></a>
- `list(filter?: WorkThreadFilter): WorkThread[]` — List threads with optional filters.  On a storage that cannot load synchronously (JSONL segment mode, a file read by mmap) and has not loaded yet, this method throws `StorageNotLoadedError`: call `await storage.ensureLoaded()` first.
<a id="member-getchildren"></a>
- `getChildren(parentId: string): WorkThread[]` — Get child threads of a parent thread.  On a storage that cannot load synchronously (JSONL segment mode, a file read by mmap) and has not loaded yet, this method throws `StorageNotLoadedError`: call `await storage.ensureLoaded()` first.
<a id="member-cantransition"></a>
- `canTransition(threadId: string, newStatus: WorkThreadStatus): boolean` — Check if a thread can transition to a new status.  On a storage that cannot load synchronously (JSONL segment mode, a file read by mmap) and has not loaded yet, this method throws `StorageNotLoadedError`: call `await storage.ensureLoaded()` first.

## Examples

**In[1]:=**
```ts
const manager = new WorkThreadManager(storage);

// Create and claim a thread
const thread = await manager.create('Implement feature X');
const claimed = await manager.claim(thread.id, 'agent_1');

// Complete the thread
await manager.complete(thread.id);
```
*Not executed during generation.*

## See Also

[`BLOCKED_BY_RELATION`](BLOCKED_BY_RELATION.md) · [`CHILD_OF_RELATION`](CHILD_OF_RELATION.md) · [`CreateWorkThreadOptions`](CreateWorkThreadOptions.md) · [`decodeLegacyWorkThread`](decodeLegacyWorkThread.md) · [`migrateLegacyWorkThreads`](migrateLegacyWorkThreads.md) · [`WORK_THREAD_ENTITY_TYPE`](WORK_THREAD_ENTITY_TYPE.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/WorkThreadManager.ts#L149`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/WorkThreadManager.ts#L149)

<!-- END GENERATED -->
