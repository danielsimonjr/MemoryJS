[MemoryJS Reference](../../index.md) / [agent](index.md) / LearningTrace

# LearningTrace

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/learning/LearningTrace.ts:183`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/LearningTrace.ts#L183)

**Usage**

```ts
new LearningTrace(storage, deps, options)
```

Persistence and tree access for learning traces (spec RS-22).

## Import

```ts
import { LearningTrace } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class LearningTrace
new LearningTrace(storage: IGraphStorage, deps?: LearningTraceDeps, options?: LearningTraceOptions): LearningTrace
```

## Public Members

<a id="member-create"></a>
- `create(record: Omit<LearningTraceRecord, "id">): Promise<string>` — Create a trace. When `parentTraceId` is given, a `child_of` relation from the new trace to the parent is written after the entity. The two writes are not atomic.
<a id="member-appendaction"></a>
- `appendAction(id: string, action: LearningTraceAction): Promise<LearningTraceRecord>` — Append one action, folding the oldest actions when a cap is exceeded.
<a id="member-appendactions"></a>
- `appendActions(id: string, actions: readonly LearningTraceAction[]): Promise<LearningTraceRecord>` — Append several actions in one committed write (one OCC round trip instead of one per action). Folding applies to the combined list exactly as if the actions had been appended one at a time.  Inside {@link LearningTrace.batch} the append is queued and combined with the other queued writes of the same trace, so N appends in one phase cost one durable write, not N.
<a id="member-setmetrics"></a>
- `setMetrics(id: string, metrics: EvalMetrics): Promise<LearningTraceRecord>` — Replace the metrics of a trace.
<a id="member-addrevisionid"></a>
- `addRevisionId(id: string, revisionId: string): Promise<LearningTraceRecord>` — Add a revision id to a trace. An id already present is not added twice.
<a id="member-get"></a>
- `get(id: string): Promise<LearningTraceRecord | undefined>` — Read one trace record.
<a id="member-load"></a>
- `load(traceId: string): Promise<TraceTree>` — Rebuild the trace tree rooted at `traceId` from `child_of` relations. Cycle-safe: a trace already on the current path is not expanded again.
<a id="member-tomermaid"></a>
- `toMermaid(tree: TraceTree): string` — Render a trace tree as a Mermaid `graph TD` diagram. Node labels are `<learnerKind> r<round> <subsetLabel> (allPass=…)`; quotes and newlines are escaped.
<a id="member-writestate"></a>
- `writeState(id: string, json: string, check?: (current: string | undefined) => void): Promise<void>` — Store the serialized leaf-learner state as numbered `[leaf-state i/n] <chunk>` observations of a trace (each chunk within the 5000-character observation cap). Replaces any earlier state observation. Read-modify-write with OCC, retried on conflict. `check` runs against the stored state on every attempt (also after an entity-version retry), so a caller can reject the write when the stored state moved (compare-and-swap).
<a id="member-readstate"></a>
- `readState(id: string): Promise<string | undefined>` — Read the serialized leaf-learner state stored by {@link LearningTrace.writeState}.
<a id="member-writetasks"></a>
- `writeTasks(id: string, json: string): Promise<void>` — Store the task records of a leaf-learner run as numbered `[leaf-tasks i/n] <chunk>` observations. Written once: a second call for the same trace throws, so the tasks of a run cannot change under it.
<a id="member-readtasks"></a>
- `readTasks(id: string): Promise<string | undefined>` — Read the task records stored by {@link LearningTrace.writeTasks}.
<a id="member-batch"></a>
- `batch<T>(traceId: string, fn: () => Promise<T>): Promise<T>` — Run `fn` with trace writes for `traceId` coalesced, then flush them in one durable write.  Writes to `traceId` issued inside the callback are queued and combined in call order, so a phase that saves state, appends an action and updates metrics costs one write instead of three. Reads (`get`/`readState`/`readTasks`/`load`) for that trace see the queued writes. Each save's own compare-and-swap guard still runs, against the state the batch would produce.  Batching is scoped per trace, not per instance: sibling learners share one `LearningTrace` and write their own traces concurrently, so a global scope would make one sibling's flush cover another's writes.  Durability tradeoff: step-boundary resumability is unchanged — the flush is the same `updateEntity` with the same OCC version, so anything queued for the step is durable before `batch` returns on the success path. A process crash *inside* the step before the flush now loses intra-step checkpoints that were individually durable under the unbatched path (only the last successful step boundary is guaranteed). A throw from `fn` still commits the queued writes issued before the throw (matching unbatched behaviour failure-lesson dedup relies on); a throw from a queued write's OCC guard discards the whole batch of that trace and rethrows.  Calls for the same trace nest: only the outermost call flushes.

## Examples

**In[1]:=**
```ts
const traces = new LearningTrace(storage, { entityManager, relationManager });
const rootId = await traces.create({ learnerKind: 'leaf', round: 0, subsetLabel: 'all',
  actions: [], revisionIds: [], metrics });
```
*Not executed during generation.*

## See Also

[`LearningTraceDeps`](LearningTraceDeps.md) · [`LearningTraceOptions`](LearningTraceOptions.md) · [`TraceTree`](TraceTree.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/LearningTrace.ts#L183`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/LearningTrace.ts#L183)

<!-- END GENERATED -->
