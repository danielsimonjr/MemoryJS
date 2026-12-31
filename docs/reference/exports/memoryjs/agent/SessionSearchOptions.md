[MemoryJS Reference](../../index.md) / [agent](index.md) / SessionSearchOptions

# SessionSearchOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/SessionQueryBuilder.ts:20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionQueryBuilder.ts#L20)

**Usage**

```ts
interface SessionSearchOptions
```

Session search options for filtering results.

## Import

```ts
import type { SessionSearchOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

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
- Source [`src/agent/SessionQueryBuilder.ts#L20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionQueryBuilder.ts#L20)

<!-- END GENERATED -->
