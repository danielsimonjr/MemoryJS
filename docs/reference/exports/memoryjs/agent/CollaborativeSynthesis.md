[MemoryJS Reference](../../index.md) / [agent](index.md) / CollaborativeSynthesis

# CollaborativeSynthesis

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/CollaborativeSynthesis.ts:122`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/CollaborativeSynthesis.ts#L122)

**Usage**

```ts
new CollaborativeSynthesis(storage, traversal, salienceEngine, config)
```

Collaboratively synthesises context from a seed entity's graph neighbourhood.

## Import

```ts
import { CollaborativeSynthesis } from '@danielsimonjr/memoryjs';
```

## Details

- The synthesis pipeline: 1. BFS-traverse neighbors up to `maxDepth` hops from the seed. 2. Score each neighbor with the provided SalienceEngine. 3. Filter neighbors below `minNeighborSalience`. 4. Keep at most `maxNeighbors` (highest salience first). 5. Group survivors by `entityType` and emit one summary line per group    plus the top observation from the highest-scoring entity in that group.

## TypeScript Signatures

```ts
class CollaborativeSynthesis
new CollaborativeSynthesis(storage: IGraphStorage, traversal: GraphTraversal, salienceEngine: SalienceEngine, config?: CollaborativeSynthesisConfig): CollaborativeSynthesis
```

## Public Members

<a id="member-synthesize"></a>
- `synthesize(seedEntityName: string, context?: SalienceContext): Promise<SynthesisResult>` — Synthesize collaborative context starting from a seed entity.
<a id="member-resolveconflicts"></a>
- `resolveConflicts(result: SynthesisResult, policy: ConflictResolutionPolicy): Map<string, AgentEntity>` — Pick a winner per `ConflictView` according to the supplied policy. Returns a map keyed by `entityName` whose values are the winning `AgentEntity`. Pure function — does not mutate the synthesis result or persist anything to storage. Callers feed the winners back through their write path of choice (e.g. `EntityManager.updateEntity`).

## Examples

**In[1]:=**
```ts
const synth = new CollaborativeSynthesis(storage, traversal, salienceEngine);
const result = await synth.synthesize('Alice', { currentTask: 'planning' });
console.log(result.synthesizedObservations);
```
*Not executed during generation.*

## See Also

[`CollaborativeSynthesisConfig`](CollaborativeSynthesisConfig.md) · [`SynthesisResult`](SynthesisResult.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/CollaborativeSynthesis.ts#L122`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/CollaborativeSynthesis.ts#L122)

<!-- END GENERATED -->
