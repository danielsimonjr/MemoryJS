[MemoryJS Reference](../../index.md) / [agent](index.md) / DistillationPipeline

# DistillationPipeline

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/DistillationPipeline.ts:73`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DistillationPipeline.ts#L73)

**Usage**

```ts
new DistillationPipeline()
```

Orchestrates a sequence of IDistillationPolicy instances.

## Import

```ts
import { DistillationPipeline } from '@danielsimonjr/memoryjs';
```

## Details

- Each policy is applied in order. After the final policy, per-policy removal stats are synthesised by comparing intermediate counts.

## TypeScript Signatures

```ts
class DistillationPipeline
new DistillationPipeline(): DistillationPipeline
```

## Public Members

<a id="member-addpolicy"></a>
- `addPolicy(policy: IDistillationPolicy, name?: string): void` — Add a policy to the end of the pipeline.
<a id="member-clearpolicies"></a>
- `clearPolicies(): void` — Remove all policies from the pipeline.
<a id="member-policycount"></a>
- `policyCount: number` — Number of policies currently registered.
<a id="member-distill"></a>
- `distill(results: HybridSearchResult[], config?: DistillationConfig): Promise<DistillationResult>` — Run the distillation pipeline over a set of search results.  If no policies are configured, all inputs are passed through unchanged (with synthetic distilledScore = combined score).
<a id="member-getpolicynames"></a>
- `getPolicyNames(): string[]` — Names of registered policies (in order).
<a id="member-aspolicyadapter"></a>
- `asPolicyAdapter(): IDistillationPolicy` — Return this pipeline as an IDistillationPolicy adapter.  The adapter's `distill()` calls the pipeline and returns only the kept DistilledMemory array (discarding the stats wrapper), making it compatible with any component that accepts IDistillationPolicy.

## Examples

**In[1]:=**
```ts
const pipeline = new DistillationPipeline();
pipeline.addPolicy(new DefaultDistillationPolicy());

const result = await pipeline.distill(searchResults, {
  minScore: 0.3,
  queryKeywords: ['hotel', 'budget'],
});

console.log(`Kept ${result.stats.outputCount} of ${result.stats.inputCount}`);
```
*Not executed during generation.*

## See Also

[`DistillationResult`](DistillationResult.md) · [`DistillationStats`](DistillationStats.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DistillationPipeline.ts#L73`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DistillationPipeline.ts#L73)

<!-- END GENERATED -->
