[MemoryJS Reference](../../index.md) / [agent](index.md) / ObserverPipeline

# ObserverPipeline

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ObserverPipeline.ts:123`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ObserverPipeline.ts#L123)

**Usage**

```ts
new ObserverPipeline(entityManager, options)
```

Event-driven observation processing pipeline.

## Import

```ts
import { ObserverPipeline } from '@danielsimonjr/memoryjs';
```

## Details

- Scores, categorizes, and optionally tags observations as they are added to the knowledge graph. Integrates with GraphEventEmitter for automatic processing and provides manual batch processing.

## TypeScript Signatures

```ts
class ObserverPipeline
new ObserverPipeline(entityManager: EntityManager, options?: ObserverPipelineOptions): ObserverPipeline
```

## Public Members

<a id="member-attach"></a>
- `attach(emitter: GraphEventEmitter): () => void` — Start listening to observation events from a GraphEventEmitter.  Subscribes to `observation:added` events and processes each observation through the scoring pipeline.
<a id="member-scoreobservation"></a>
- `scoreObservation(observation: string, entityName: string): ObservationScore` — Score a single observation using heuristic analysis.  Scoring factors: - Length: Longer observations (up to a point) score higher - Named entities: Capitalized words boost score - Specificity: Numbers and dates boost score - Category match: Matching a known category boosts score
<a id="member-categorize"></a>
- `categorize(text: string): string | undefined` — Categorize observation text using registered patterns.  Tests the observation against all registered category patterns and returns the first match.
<a id="member-processbatch"></a>
- `processBatch(observations: { entityName: string; contents: string[]; }[]): ObservationScore[]` — Process a batch of observations through the scoring pipeline.  Scores all observations and filters by the importance threshold.
<a id="member-onscored"></a>
- `onScored(listener: (scored: ObservationScore) => void): () => void` — Register a listener for scored observations.  Listeners are called for each observation that passes the threshold during event-driven processing via attach().
<a id="member-getstats"></a>
- `getStats(): ObserverPipelineStats` — Get current processing statistics.
<a id="member-resetstats"></a>
- `resetStats(): void` — Reset all processing statistics to zero.

## Examples

**In[1]:=**
```ts
const pipeline = new ObserverPipeline(entityManager, {
  minImportanceThreshold: 0.3,
  autoTag: true,
});

// Attach to event emitter for automatic processing
const detach = pipeline.attach(emitter);

// Listen for scored observations
pipeline.onScored((scored) => {
  console.log(`${scored.entityName}: ${scored.score} (${scored.category})`);
});

// Later: detach();
```
*Not executed during generation.*

## See Also

[`ObservationScore`](ObservationScore.md) · [`ObserverPipelineOptions`](ObserverPipelineOptions.md) · [`ObserverPipelineStats`](ObserverPipelineStats.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ObserverPipeline.ts#L123`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ObserverPipeline.ts#L123)

<!-- END GENERATED -->
