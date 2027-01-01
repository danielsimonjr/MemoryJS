[MemoryJS Reference](../../index.md) / [agent](index.md) / EndSessionResult

# EndSessionResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/SessionManager.ts:83`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionManager.ts#L83)

**Usage**

```ts
interface EndSessionResult
```

Result of ending a session.

## Import

```ts
import type { EndSessionResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EndSessionResult
```

## Public Members

<a id="member-session"></a>
- `session: SessionEntity` — Updated session entity
<a id="member-memoriescleaned"></a>
- `memoriesCleaned: number` — Number of memories cleaned up
<a id="member-memoriespromoted"></a>
- `memoriesPromoted: number` — Number of memories promoted
<a id="member-summary"></a>
- `summary?: AgentEntity` — Episodic summary created (if enabled)

## See Also

[`SessionConfig`](SessionConfig.md) · [`SessionHistoryOptions`](SessionHistoryOptions.md) · [`SessionManager`](SessionManager.md) · [`StartSessionOptions`](StartSessionOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SessionManager.ts#L83`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionManager.ts#L83)

<!-- END GENERATED -->
