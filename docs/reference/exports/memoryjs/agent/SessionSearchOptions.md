[MemoryJS Reference](../../index.md) / [agent](index.md) / SessionSearchOptions

# SessionSearchOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/SessionQueryBuilder.ts:20`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/SessionQueryBuilder.ts#L20)

**Usage**

```ts
interface SessionSearchOptions
```

Session search options for filtering results.

## Import

```ts
import type { SessionSearchOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface SessionSearchOptions
```

## Public Members

<a id="member-sessionid"></a>
- `sessionId?: string` — Restrict to specific session
<a id="member-includerelatedsessions"></a>
- `includeRelatedSessions?: boolean` — Include memories from related sessions
<a id="member-activesessionsonly"></a>
- `activeSessionsOnly?: boolean` — Only include memories from active sessions

## See Also

[`EntityWithContext`](EntityWithContext.md) · [`SearchFunction`](SearchFunction.md) · [`SessionQueryBuilder`](SessionQueryBuilder.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SessionQueryBuilder.ts#L20`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/SessionQueryBuilder.ts#L20)

<!-- END GENERATED -->
