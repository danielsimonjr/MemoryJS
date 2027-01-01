[MemoryJS Reference](../../index.md) / [agent](index.md) / ConsolidationScheduler

# ConsolidationScheduler

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ConsolidationScheduler.ts:90`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationScheduler.ts#L90)

**Usage**

```ts
new ConsolidationScheduler(pipeline, compressionManager?, config?)
```

Schedules periodic memory consolidation operations.

## Import

```ts
import { ConsolidationScheduler } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class ConsolidationScheduler
new ConsolidationScheduler(pipeline: ConsolidationPipeline, compressionManager?: CompressionManager, config?: ConsolidationSchedulerConfig): ConsolidationScheduler
```

## Public Members

<a id="member-initialcyclepromise"></a>
- `initialCyclePromise?: Promise<void>` — Promise for the immediate cycle launched by start(). Exposed so callers (e.g., tests) can await the first cycle during teardown.
<a id="member-start"></a>
- `start(): void` — Start the scheduled consolidation process. Multiple calls are idempotent — only the first call starts the scheduler. One cycle runs immediately on start.
<a id="member-whenidle"></a>
- `whenIdle(): Promise<void>` — Wait until every scheduled cycle that started has settled. Call it after `stop()`.
<a id="member-stop"></a>
- `stop(): void` — Stop the scheduled consolidation process. Any in-progress cycle completes; no new cycles are started.
<a id="member-isrunning"></a>
- `isRunning(): boolean` — Whether the scheduler is currently active.
<a id="member-getinterval"></a>
- `getInterval(): number` — The configured consolidation interval in milliseconds.
<a id="member-runnow"></a>
- `runNow(): Promise<ConsolidationCycleResult>` — Run a consolidation cycle on demand, independently of the scheduled interval.
<a id="member-getconfig"></a>
- `getConfig(): Readonly<Required<Pick<ConsolidationSchedulerConfig, 'consolidationIntervalMs' | 'autoMergeDuplicates' | 'duplicateThreshold'>>>` — Get the current configuration.

## Examples

**In[1]:=**
```ts
const scheduler = new ConsolidationScheduler(pipeline, compressionManager, {
  consolidationIntervalMs: 2 * 60 * 60 * 1000, // every 2 hours
  autoMergeDuplicates: true,
  onConsolidationComplete: (result) => {
    console.log(`Promoted: ${result.consolidation.memoriesPromoted}`);
  },
});

scheduler.start();
// ...later
scheduler.stop();

// Run a cycle on-demand
const result = await scheduler.runNow();
```
*Not executed during generation.*

## See Also

[`ConsolidationCycleResult`](ConsolidationCycleResult.md) · [`ConsolidationSchedulerConfig`](ConsolidationSchedulerConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ConsolidationScheduler.ts#L90`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConsolidationScheduler.ts#L90)

<!-- END GENERATED -->
