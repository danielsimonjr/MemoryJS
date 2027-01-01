[MemoryJS Reference](../../index.md) / [agent](index.md) / ToolCallObserver

# ToolCallObserver

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ToolCallObserver.ts:39`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ToolCallObserver.ts#L39)

**Usage**

```ts
new ToolCallObserver(manager)
```

Times tool calls and records their outcomes in `ToolAffordanceManager`.

## Import

```ts
import { ToolCallObserver } from '@danielsimonjr/memoryjs';
```

## Details

- Call `observeStart` before a tool runs. Call one of the completion methods after the tool ends. The observer also emits an event for each step.

### TypeScript signatures

```ts
class ToolCallObserver
new ToolCallObserver(manager: ToolAffordanceManager): ToolCallObserver
```

## Public Members

<a id="member-events"></a>
- `readonly events: EventEmitter<any>` — Public event emitter — subscribe for `toolCall:start|complete|error|partial`.
<a id="member-setinteractionlog"></a>
- `setInteractionLog(log?: Pick<InteractionLog, 'append'>, sessionId?: string): void` — Attach or detach (no argument) the InteractionLog that receives tool_call / tool_output records. Off by default. Appends are fire-and-forget: they never delay `toolCall:*` events.
<a id="member-observestart"></a>
- `observeStart(toolName: string, args?: Record<string, unknown>): string` — Begin observing a tool call. Returns a call id the caller threads through to one of `observeComplete` / `observeError` / `observePartial` / `cancel`. Emits `toolCall:start`.
<a id="member-observecomplete"></a>
- `observeComplete(callId: string, meta?: { result?: string; }): Promise<void>` — Record successful completion. No-op when `callId` is unknown (defensive — callers may double-call or pass stale ids; we don't pollute the affordance stats with phantom successes).
<a id="member-observeerror"></a>
- `observeError(callId: string, error: Error | string): Promise<void>` — Record a failure. `error` may be an `Error` instance or a plain string; the message is stored in `errorMessage` for the manager's `commonFailureModes` ranking. No-op on unknown `callId`.
<a id="member-observepartial"></a>
- `observePartial(callId: string, reason: string): Promise<void>` — Record a partial outcome — the tool returned a usable but incomplete result. `reason` is stored as the `errorMessage` so it surfaces in `commonFailureModes`. No-op on unknown `callId`.
<a id="member-cancel"></a>
- `cancel(callId: string): void` — Drop an in-flight observation without recording — e.g. the user cancelled the tool call before it completed. No-op on unknown `callId`.
<a id="member-inflightcount"></a>
- `inFlightCount(): number` — Number of in-flight (started but not yet completed) calls.

## See Also

[`ToolCallEvent`](ToolCallEvent.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ToolCallObserver.ts#L39`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ToolCallObserver.ts#L39)

<!-- END GENERATED -->
