[MemoryJS Reference](../../index.md) / [agent](index.md) / SessionManager

# SessionManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/SessionManager.ts:122`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/SessionManager.ts#L122)

**Usage**

```ts
new SessionManager(storage, workingMemory, config, episodicMemory)
```

Manages session lifecycle for conversations and tasks.

## Import

```ts
import { SessionManager } from '@danielsimonjr/memoryjs';
```

## Details

- SessionManager is the primary interface for conversation/task session management. It coordinates with WorkingMemoryManager for memory scoping and provides lifecycle management including creation, ending, and linking.

## TypeScript Signatures

```ts
class SessionManager
new SessionManager(storage: IGraphStorage, workingMemory: WorkingMemoryManager, config?: SessionConfig, episodicMemory?: EpisodicMemoryManager): SessionManager
```

## Public Members

<a id="member-startsession"></a>
- `startSession(options?: StartSessionOptions): Promise<SessionEntity>` — Start a new session.  Creates a SessionEntity with active status and stores it in both storage and the active sessions map. Supports continuation from a previous session via previousSessionId.
<a id="member-endsession"></a>
- `endSession(sessionId: string, status?: "completed" | "abandoned", outcome?: SessionOutcome): Promise<EndSessionResult>` — End a session.  Updates the session with end timestamp and status, optionally promotes high-confidence memories and cleans up working memories based on configuration.
<a id="member-getactivesession"></a>
- `getActiveSession(sessionId?: string): Promise<SessionEntity | undefined>` — Get active session(s).
<a id="member-getactivesessions"></a>
- `getActiveSessions(): SessionEntity[]` — Get all active sessions.
<a id="member-getsessionhistory"></a>
- `getSessionHistory(options?: SessionHistoryOptions): Promise<SessionEntity[]>` — Get session history with filtering.  Returns sessions from storage matching the provided filters, sorted by most recent first with pagination support.
<a id="member-linksessions"></a>
- `linkSessions(sessionIds: string[]): Promise<void>` — Link multiple sessions as related.  Updates relatedSessionIds on all specified sessions to include references to each other, enabling bidirectional traversal.
<a id="member-getsessionchain"></a>
- `getSessionChain(sessionId: string): Promise<SessionEntity[]>` — Get chain of linked sessions starting from a session.  Traverses previousSessionId and relatedSessionIds to build a chain of connected sessions, sorted from oldest to newest.
<a id="member-getconfig"></a>
- `getConfig(): Readonly<Required<SessionConfig>>` — Get current configuration.
<a id="member-getactivesessioncount"></a>
- `getActiveSessionCount(): number` — Get the count of active sessions.

## Examples

**In[1]:=**
```ts
const sm = new SessionManager(storage, workingMemory);

// Start a new session
const session = await sm.startSession({
  goalDescription: 'Plan a trip to Tokyo',
  taskType: 'trip_planning',
});

// Create memories during session
await workingMemory.createWorkingMemory(
  session.sessionId,
  'User prefers budget hotels'
);

// End session with promotion
const result = await sm.endSession(session.sessionId, 'completed');
console.log(`Promoted ${result.memoriesPromoted} memories`);
```
*Not executed during generation.*

## See Also

[`EndSessionResult`](EndSessionResult.md) · [`SessionConfig`](SessionConfig.md) · [`SessionHistoryOptions`](SessionHistoryOptions.md) · [`StartSessionOptions`](StartSessionOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SessionManager.ts#L122`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/SessionManager.ts#L122)

<!-- END GENERATED -->
