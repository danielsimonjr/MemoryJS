[MemoryJS Reference](../../index.md) / [agent](index.md) / ProspectiveMemoryConfig

# ProspectiveMemoryConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ProspectiveMemoryManager.ts:81`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProspectiveMemoryManager.ts#L81)

**Usage**

```ts
interface ProspectiveMemoryConfig
```

Configuration for `ProspectiveMemoryManager`.

## Import

```ts
import type { ProspectiveMemoryConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ProspectiveMemoryConfig
```

## Public Members

<a id="member-defaultexpiryhours"></a>
- `defaultExpiryHours?: number` — Default expiry for un-fired intentions. After `now > expiresAt`, `expireOverdue()` will transition the intention's lifecycle to `'expired'`. Default: 168 hours (1 week).
<a id="member-maxpendingpersession"></a>
- `maxPendingPerSession?: number` — Maximum pending intentions per session. Default: 100.
<a id="member-procedureinvoker"></a>
- `procedureInvoker?: ProcedureInvoker` — Procedure invoker callback. When `action.kind === 'invoke'` fires, the manager calls this with the procedure id. Absent ⇒ invoke actions still transition the entity to `'fired'` but no downstream procedure runs.
<a id="member-predicateevaluator"></a>
- `predicateEvaluator?: PredicateEvaluator` — Evaluator for `conditional` triggers. Without one, conditional intentions persist but never fire (the warning from `scheduleConditional` says so). With one, `tick()` calls it for each pending conditional intention, honouring `checkIntervalMs` when the trigger sets it.

## See Also

[`PredicateEvaluator`](PredicateEvaluator.md) · [`ProcedureInvoker`](ProcedureInvoker.md) · [`ProspectiveMemoryManager`](ProspectiveMemoryManager.md) · [`ScheduleOptions`](ScheduleOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ProspectiveMemoryManager.ts#L81`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProspectiveMemoryManager.ts#L81)

<!-- END GENERATED -->
