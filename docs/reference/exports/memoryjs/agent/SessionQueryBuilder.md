[MemoryJS Reference](../../index.md) / [agent](index.md) / SessionQueryBuilder

# SessionQueryBuilder

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/SessionQueryBuilder.ts:76`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionQueryBuilder.ts#L76)

**Usage**

```ts
new SessionQueryBuilder(storage, sessionManager)
```

Builds session-scoped queries with fluent API.

## Import

```ts
import { SessionQueryBuilder } from '@danielsimonjr/memoryjs';
```

## Details

- SessionQueryBuilder provides a chainable interface for building complex session-scoped queries. All filters are accumulated and applied when search() or execute() is called.

### TypeScript signatures

```ts
class SessionQueryBuilder
new SessionQueryBuilder(storage: IGraphStorage, sessionManager: SessionManager): SessionQueryBuilder
```

## Public Members

<a id="member-setsearchfunction"></a>
- `setSearchFunction(fn: SearchFunction): SessionQueryBuilder` — Set a custom search function for executing queries. If not set, searches will use storage's basic entity search.
<a id="member-forsession"></a>
- `forSession(sessionId: string): SessionQueryBuilder` — Restrict search to a specific session.
<a id="member-withrelatedsessions"></a>
- `withRelatedSessions(): SessionQueryBuilder` — Include memories from sessions related to the primary session. Must be used with forSession().
<a id="member-forsessions"></a>
- `forSessions(sessionIds: string[]): SessionQueryBuilder` — Restrict search to specific sessions by IDs.
<a id="member-fromcurrentsession"></a>
- `fromCurrentSession(): Promise<SessionQueryBuilder>` — Restrict search to the current active session. Returns this for chaining (async operation performed at search time).
<a id="member-fromlastnsessions"></a>
- `fromLastNSessions(n: number): Promise<SessionQueryBuilder>` — Query memories from the last N sessions.
<a id="member-withtaskid"></a>
- `withTaskId(taskId: string): SessionQueryBuilder` — Filter to memories associated with a specific task.
<a id="member-intimerange"></a>
- `inTimeRange(start: string, end: string): SessionQueryBuilder` — Filter to memories within a time range.
<a id="member-createdtoday"></a>
- `createdToday(): SessionQueryBuilder` — Filter to memories created today.
<a id="member-createdinlasthours"></a>
- `createdInLastHours(hours: number): SessionQueryBuilder` — Filter to memories created in the last N hours.
<a id="member-createdinlastdays"></a>
- `createdInLastDays(days: number): SessionQueryBuilder` — Filter to memories created in the last N days.
<a id="member-withimportance"></a>
- `withImportance(min?: number, max?: number): SessionQueryBuilder` — Filter by importance range.
<a id="member-oftypes"></a>
- `ofTypes(...types: MemoryType[]): SessionQueryBuilder` — Filter to specific memory types.
<a id="member-withlimit"></a>
- `withLimit(limit: number): SessionQueryBuilder` — Limit the number of results.
<a id="member-withoffset"></a>
- `withOffset(offset: number): SessionQueryBuilder` — Skip a number of results (for pagination).
<a id="member-search"></a>
- `search(query: string): Promise<AgentEntity[]>` — Execute search with the accumulated filters.
<a id="member-searchwithrecencyranking"></a>
- `searchWithRecencyRanking(query: string, recencyWeight?: number): Promise<AgentEntity[]>` — Execute search across sessions with recency-based ranking. More recent sessions get a boost to their relevance scores.
<a id="member-execute"></a>
- `execute(): Promise<AgentEntity[]>` — Get all entities matching filters without search query.
<a id="member-getentitywithcontext"></a>
- `getEntityWithContext(name: string, includeRelatedSessions?: boolean): Promise<EntityWithContext | undefined>` — Get entity with session context.
<a id="member-reset"></a>
- `reset(): SessionQueryBuilder` — Reset all filters for reuse.

## Examples

**In[1]:=**
```ts
const builder = new SessionQueryBuilder(storage, sessionManager);

// Simple session-scoped search
const results = await builder
  .forSession('session_123')
  .search('hotels');

// Complex query with temporal filter
const results = await builder
  .forSession('session_123')
  .withRelatedSessions()
  .withTaskId('trip_planning')
  .createdInLastDays(7)
  .withImportance(5, 10)
  .withLimit(20)
  .search('budget');

// Query across recent sessions
const results = await builder
  .fromLastNSessions(5)
  .ofTypes('episodic', 'semantic')
  .search('user preferences');
```
*Not executed during generation.*

## See Also

[`EntityWithContext`](EntityWithContext.md) · [`SearchFunction`](SearchFunction.md) · [`SessionSearchOptions`](SessionSearchOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SessionQueryBuilder.ts#L76`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionQueryBuilder.ts#L76)

<!-- END GENERATED -->
