[MemoryJS Reference](../../index.md) / [agent](index.md) / ProspectiveMemoryManager

# ProspectiveMemoryManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ProspectiveMemoryManager.ts:153`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProspectiveMemoryManager.ts#L153)

**Usage**

```ts
new ProspectiveMemoryManager(storage, config?)
```

Manages prospective memories with time / event / conditional triggers.

## Import

```ts
import { ProspectiveMemoryManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class ProspectiveMemoryManager
new ProspectiveMemoryManager(storage: IGraphStorage, config?: ProspectiveMemoryConfig): ProspectiveMemoryManager
```

## Public Members

<a id="member-lastdeniedbypolicy"></a>
- `lastDeniedByPolicy: readonly string[]` — The intentions that the last `tick`, `onObservation` or `expireOverdue` left unchanged because the governance policy refused the write. A sweep skips such an intention and goes on; the next sweep tries it once again.
<a id="member-lastdeniedcount"></a>
- `lastDeniedCount: number` — How many intentions the last sweep left unchanged; `lastDeniedByPolicy` lists at most the first 100 of them.
<a id="member-scheduleat"></a>
- `scheduleAt(content: string, at: Date, options?: ScheduleOptions): Promise<ProspectiveEntity>` — Schedule a time-based reminder.
<a id="member-scheduleonevent"></a>
- `scheduleOnEvent(content: string, condition: TriggerCondition, options?: ScheduleOptions): Promise<ProspectiveEntity>` — Schedule an event-based intention.
<a id="member-scheduleconditional"></a>
- `scheduleConditional(content: string, predicate: string, options?: ScheduleOptions & { checkIntervalMs?: number; }): Promise<ProspectiveEntity>` — Schedule a conditional-predicate intention. The intention is persisted in either case. When no `predicateEvaluator` is configured, `tick()` never fires it and a one-time warning is logged. When one is configured, `tick()` evaluates the predicate. Set `checkIntervalMs` to limit how often the evaluator runs. See `docs/roadmap/MEMORY_TYPES_EXPANSION.md` §4.7.
<a id="member-getpending"></a>
- `getPending(filter?: { sessionId?: string; agentId?: string; }): Promise<ProspectiveEntity[]>` — Get pending intentions, optionally filtered by session / agent. Sorted by next fire time for time triggers (earliest first); event and conditional triggers sort after.
<a id="member-getfired"></a>
- `getFired(filter?: { sessionId?: string; agentId?: string; sinceDate?: Date; }): Promise<ProspectiveEntity[]>` — Get fired intentions (audit / history).
<a id="member-tick"></a>
- `tick(now?: Date): Promise<FiredEvent[]>` — Fire any time / time-window triggers whose criteria are met.
<a id="member-onobservation"></a>
- `onObservation(observation: string, context: ObservationContext): Promise<FiredEvent[]>` — Process an incoming observation. `cancelOnEvent` is checked first; if it matches, the entity is cancelled and no fire happens (D2). Otherwise, event-based triggers whose condition matches fire.
<a id="member-cancel"></a>
- `cancel(entityName: string): Promise<CancelResult>` — Cancel an intention. Returns a discriminated status so callers can distinguish typo / already-fired / already-cancelled / actual cancel.
<a id="member-expireoverdue"></a>
- `expireOverdue(now?: Date): Promise<number>` — Mark intentions past their `expiresAt` as `'expired'`. Returns the count transitioned. Malformed `expiresAt` strings are logged and skipped (defense against bad imported data).

## Examples

**In[1]:=**
```ts
const pmm = new ProspectiveMemoryManager(storage, {
  procedureInvoker: ctx.procedureManager.invoke.bind(ctx.procedureManager),
});

await pmm.scheduleAt('Brief on CI failures', new Date(Date.now() + 3_600_000));
await pmm.scheduleOnEvent('Remind about deadline', { tags: ['migration'] });

const fired = await pmm.tick();
for (const event of fired) {
  if (event.invocationError) {
    // The intention fired but the invoker rejected.
  } else if (event.injectionPayload) {
    // Surface this to the agent's next wake-up.
  }
}
```
*Not executed during generation.*

## See Also

[`PredicateEvaluator`](PredicateEvaluator.md) · [`ProcedureInvoker`](ProcedureInvoker.md) · [`ProspectiveMemoryConfig`](ProspectiveMemoryConfig.md) · [`ScheduleOptions`](ScheduleOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ProspectiveMemoryManager.ts#L153`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProspectiveMemoryManager.ts#L153)

<!-- END GENERATED -->
