[MemoryJS Reference](../../index.md) / [agent](index.md) / DreamEngine

# DreamEngine

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/DreamEngine.ts:207`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DreamEngine.ts#L207)

**Usage**

```ts
new DreamEngine(storage, pipeline, config?)
```

Background memory maintenance engine.

## Import

```ts
import { DreamEngine } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class DreamEngine
new DreamEngine(storage: IGraphStorage, pipeline: ConsolidationPipeline, config?: DreamEngineConfig): DreamEngine
```

## Public Members

<a id="member-start"></a>
- `start(): void` — Start the periodic dream cycle timer. Calling start() while already running is a no-op.
<a id="member-stop"></a>
- `stop(): void` — Stop the periodic timer. Any in-flight cycle continues to completion.
<a id="member-whenidle"></a>
- `whenIdle(): Promise<void>` — Wait until every scheduled cycle that started has settled. Call it after `stop()`.
<a id="member-isrunning"></a>
- `isRunning(): boolean` — Whether the periodic timer is currently active.
<a id="member-rundreamcycle"></a>
- `runDreamCycle(): Promise<DreamCycleResult>` — Run one full dream cycle immediately, regardless of the timer. Phases run sequentially.  Each phase is wrapped in a try/catch so a single failure cannot abort the remaining phases.  If `maxDurationMs` is reached the remaining phases are skipped and `timedOut` is set.

## Examples

**In[1]:=**
```ts
const engine = new DreamEngine(storage, pipeline, config);
engine.start();   // begin periodic dream cycles

// Force an immediate cycle
const result = await engine.runDreamCycle();

engine.stop();    // cancel periodic timer
```
*Not executed during generation.*

## See Also

[`DreamCycleResult`](DreamCycleResult.md) · [`DreamEngineCallbacks`](DreamEngineCallbacks.md) · [`DreamEngineConfig`](DreamEngineConfig.md) · [`DreamPhaseConfig`](DreamPhaseConfig.md) · [`DreamPhaseResult`](DreamPhaseResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DreamEngine.ts#L207`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DreamEngine.ts#L207)

<!-- END GENERATED -->
