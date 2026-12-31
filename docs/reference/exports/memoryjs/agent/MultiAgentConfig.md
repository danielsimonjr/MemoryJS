[MemoryJS Reference](../../index.md) / [agent](index.md) / MultiAgentConfig

# MultiAgentConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/MultiAgentMemoryManager.ts:30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MultiAgentMemoryManager.ts#L30)

**Usage**

```ts
interface MultiAgentConfig
```

Configuration for MultiAgentMemoryManager.

## Import

```ts
import type { MultiAgentConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface MultiAgentConfig
```

## Public Members

<a id="member-defaultagentid"></a>
- `defaultAgentId?: string` — Default agent ID for single-agent scenarios
<a id="member-defaultvisibility"></a>
- `defaultVisibility?: MemoryVisibility` — Default visibility for new memories
<a id="member-allowcrossagent"></a>
- `allowCrossAgent?: boolean` — Allow cross-agent memory access (default: true)
<a id="member-requireregistration"></a>
- `requireRegistration?: boolean` — Require agent registration before use (default: false)

## See Also

[`MultiAgentMemoryManager`](MultiAgentMemoryManager.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MultiAgentMemoryManager.ts#L30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MultiAgentMemoryManager.ts#L30)

<!-- END GENERATED -->
