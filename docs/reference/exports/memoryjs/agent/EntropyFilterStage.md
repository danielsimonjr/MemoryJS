[MemoryJS Reference](../../index.md) / [agent](index.md) / EntropyFilterStage

# EntropyFilterStage

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/EntropyFilter.ts:119`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/EntropyFilter.ts#L119)

**Usage**

```ts
new EntropyFilterStage(config)
```

ConsolidationPipeline stage that filters out low-entropy observations.

## Import

```ts
import { EntropyFilterStage } from '@danielsimonjr/memoryjs';
```

## Details

- Attaches to the ConsolidationPipeline via `registerStage()`. The stage records skipped entities in its own tracking array and returns a `StageResult` that reports them as "processed but not transformed".
- Note: ConsolidationPipeline passes the full entity list through each stage sequentially. The entropy stage marks filtered entities by not transforming them; actual exclusion behaviour depends on how the pipeline uses the result.

## TypeScript Signatures

```ts
class EntropyFilterStage
new EntropyFilterStage(config?: EntropyFilterConfig): EntropyFilterStage
```

## Public Members

<a id="member-name"></a>
- `readonly name: "entropy-filter"` — Stage name for logging/debugging
<a id="member-rejectednames"></a>
- `rejectedNames: string[]` — Returns a snapshot copy of the names rejected in the most recent `process()` call. A copy is returned to prevent external mutation of the internal array.
<a id="member-process"></a>
- `process(entities: AgentEntity[], _options: ConsolidateOptions): Promise<StageResult>` — Evaluate entities and record those that fail the entropy threshold.
<a id="member-getconfig"></a>
- `getConfig(): Readonly<Required<EntropyFilterConfig>>` — Get current filter configuration.

## Examples

**In[1]:=**
```ts
const stage = new EntropyFilterStage({ minEntropy: 2.0 });
pipeline.registerStage(stage);
```
*Not executed during generation.*

## See Also

[`computeEntropy`](computeEntropy.md) · [`EntropyFilterConfig`](EntropyFilterConfig.md) · [`passesEntropyFilter`](passesEntropyFilter.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/EntropyFilter.ts#L119`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/EntropyFilter.ts#L119)

<!-- END GENERATED -->
