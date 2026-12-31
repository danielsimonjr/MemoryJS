[MemoryJS Reference](../../index.md) / [agent](index.md) / SessionConfig

# SessionConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/SessionManager.ts:29`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/SessionManager.ts#L29)

**Usage**

```ts
interface SessionConfig
```

Configuration for SessionManager.

## Import

```ts
import type { SessionConfig } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface SessionConfig
```

## Public Members

<a id="member-consolidateonend"></a>
- `consolidateOnEnd?: boolean` — Consolidate memories on session end (default: false)
<a id="member-cleanuponend"></a>
- `cleanupOnEnd?: boolean` — Delete working memories on end (default: false)
<a id="member-promoteonend"></a>
- `promoteOnEnd?: boolean` — Promote high-confidence memories on end (default: true)
<a id="member-createsummaryonend"></a>
- `createSummaryOnEnd?: boolean` — Create episodic summary on session end (default: true when episodicMemory provided)
<a id="member-defaultagentid"></a>
- `defaultAgentId?: string` — Default agent ID for sessions

## See Also

[`EndSessionResult`](EndSessionResult.md) · [`SessionHistoryOptions`](SessionHistoryOptions.md) · [`SessionManager`](SessionManager.md) · [`StartSessionOptions`](StartSessionOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SessionManager.ts#L29`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/SessionManager.ts#L29)

<!-- END GENERATED -->
