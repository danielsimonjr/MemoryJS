[MemoryJS Reference](../../index.md) / [agent](index.md) / StartSessionOptions

# StartSessionOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/SessionManager.ts:45`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionManager.ts#L45)

**Usage**

```ts
interface StartSessionOptions
```

Options for starting a new session.

## Import

```ts
import type { StartSessionOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface StartSessionOptions
```

## Public Members

<a id="member-goaldescription"></a>
- `goalDescription?: string` — Description of session goal
<a id="member-tasktype"></a>
- `taskType?: string` — Type of task being performed
<a id="member-userintent"></a>
- `userIntent?: string` — Detected user intent
<a id="member-previoussessionid"></a>
- `previousSessionId?: string` — Continue from previous session
<a id="member-agentid"></a>
- `agentId?: string` — Agent ID for multi-agent
<a id="member-sessionid"></a>
- `sessionId?: string` — Custom session ID (default: auto-generated)

## See Also

[`EndSessionResult`](EndSessionResult.md) · [`SessionConfig`](SessionConfig.md) · [`SessionHistoryOptions`](SessionHistoryOptions.md) · [`SessionManager`](SessionManager.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SessionManager.ts#L45`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionManager.ts#L45)

<!-- END GENERATED -->
