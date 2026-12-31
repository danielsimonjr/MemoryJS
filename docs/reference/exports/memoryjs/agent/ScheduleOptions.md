[MemoryJS Reference](../../index.md) / [agent](index.md) / ScheduleOptions

# ScheduleOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ProspectiveMemoryManager.ts:112`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProspectiveMemoryManager.ts#L112)

**Usage**

```ts
interface ScheduleOptions
```

Options shared across all `schedule*` methods.

## Import

```ts
import type { ScheduleOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ScheduleOptions
```

## Public Members

<a id="member-sessionid"></a>
- `sessionId?: string` — Session this intention belongs to.
<a id="member-agentid"></a>
- `agentId?: string` — Optional agent id (multi-agent).
<a id="member-importance"></a>
- `importance?: number` — Importance 0–10. Default 5.
<a id="member-confidence"></a>
- `confidence?: number` — Confidence 0–1. Default 0.9.
<a id="member-action"></a>
- `action?: ProspectiveAction` — Override the action. Defaults to inject-context.
<a id="member-cancelonevent"></a>
- `cancelOnEvent?: TriggerCondition` — Optional cancel-on-event predicate.
<a id="member-maxfirecount"></a>
- `maxFireCount?: number` — Cap on `lifecycle.fireCount` for recurring event-based triggers.

## See Also

[`PredicateEvaluator`](PredicateEvaluator.md) · [`ProcedureInvoker`](ProcedureInvoker.md) · [`ProspectiveMemoryConfig`](ProspectiveMemoryConfig.md) · [`ProspectiveMemoryManager`](ProspectiveMemoryManager.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ProspectiveMemoryManager.ts#L112`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProspectiveMemoryManager.ts#L112)

<!-- END GENERATED -->
