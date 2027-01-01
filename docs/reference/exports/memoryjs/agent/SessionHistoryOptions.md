[MemoryJS Reference](../../index.md) / [agent](index.md) / SessionHistoryOptions

# SessionHistoryOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/SessionManager.ts:63`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionManager.ts#L63)

**Usage**

```ts
interface SessionHistoryOptions
```

Options for querying session history.

## Import

```ts
import type { SessionHistoryOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SessionHistoryOptions
```

## Public Members

<a id="member-status"></a>
- `status?: SessionStatus` — Filter by status
<a id="member-tasktype"></a>
- `taskType?: string` — Filter by task type
<a id="member-agentid"></a>
- `agentId?: string` — Filter by agent ID
<a id="member-startdate"></a>
- `startDate?: string` — Start date filter (ISO 8601)
<a id="member-enddate"></a>
- `endDate?: string` — End date filter (ISO 8601)
<a id="member-limit"></a>
- `limit?: number` — Maximum results
<a id="member-offset"></a>
- `offset?: number` — Offset for pagination

## See Also

[`EndSessionResult`](EndSessionResult.md) · [`SessionConfig`](SessionConfig.md) · [`SessionManager`](SessionManager.md) · [`StartSessionOptions`](StartSessionOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SessionManager.ts#L63`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionManager.ts#L63)

<!-- END GENERATED -->
