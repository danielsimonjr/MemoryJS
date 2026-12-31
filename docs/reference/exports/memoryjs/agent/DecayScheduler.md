[MemoryJS Reference](../../index.md) / [agent](index.md) / DecayScheduler

# DecayScheduler

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/DecayScheduler.ts:96`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DecayScheduler.ts#L96)

**Usage**

```ts
new DecayScheduler(decayEngine, config)
```

Schedules periodic decay and forget operations.

## Import

```ts
import { DecayScheduler } from '@danielsimonjr/memoryjs';
```

## Details

- The DecayScheduler runs decay analysis at configurable intervals and optionally forgets weak memories automatically. This enables autonomous memory management mimicking natural forgetting processes.
- Key features: - Configurable decay interval - Optional auto-forget after decay - Callbacks for monitoring decay/forget operations - Manual cycle execution via runNow()

## TypeScript Signatures

```ts
class DecayScheduler
new DecayScheduler(decayEngine: DecayEngine, config?: DecaySchedulerConfig): DecayScheduler
```

## Public Members

<a id="member-start"></a>
- `start(): void` — Start the scheduled decay process.  Begins periodic execution of decay cycles at the configured interval. Also runs one cycle immediately on start.  Multiple calls to start() are idempotent - only the first starts the scheduler.
<a id="member-whenidle"></a>
- `whenIdle(): Promise<void>` — Wait until every scheduled cycle that started has settled. Call it after `stop()`.
<a id="member-stop"></a>
- `stop(): void` — Stop the scheduled decay process.  Halts periodic execution. Any in-progress cycle will complete, but no new cycles will be started.
<a id="member-isrunning"></a>
- `isRunning(): boolean` — Check if scheduler is currently running.
<a id="member-getinterval"></a>
- `getInterval(): number` — Get the configured decay interval.
<a id="member-runnow"></a>
- `runNow(): Promise<DecayCycleResult>` — Run a decay cycle manually (on-demand).  This method allows triggering a decay cycle outside of the scheduled interval. Useful for: - Testing - User-initiated cleanup - One-time decay operations  Does not call `onDecayComplete`, `onForgetComplete` or `onError`; errors reject the promise.

## Examples

**In[1]:=**
```ts
const scheduler = new DecayScheduler(decayEngine, {
  decayIntervalMs: 60 * 60 * 1000, // Hourly
  autoForget: true,
  forgetOptions: {
    effectiveImportanceThreshold: 0.1,
    excludeTags: ['important', 'permanent'],
  },
  onDecayComplete: (result) => {
    console.log(`Processed ${result.entitiesProcessed} entities`);
  },
  onForgetComplete: (result) => {
    console.log(`Forgot ${result.memoriesForgotten} memories`);
  },
});

// Start scheduled decay
scheduler.start();

// Later: stop scheduled decay
scheduler.stop();

// Run a single cycle manually
const result = await scheduler.runNow();
```
*Not executed during generation.*

## See Also

[`DecayCycleResult`](DecayCycleResult.md) · [`DecaySchedulerConfig`](DecaySchedulerConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DecayScheduler.ts#L96`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DecayScheduler.ts#L96)

<!-- END GENERATED -->
