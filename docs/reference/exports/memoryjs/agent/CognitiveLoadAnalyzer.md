[MemoryJS Reference](../../index.md) / [agent](index.md) / CognitiveLoadAnalyzer

# CognitiveLoadAnalyzer

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/CognitiveLoadAnalyzer.ts:79`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/CognitiveLoadAnalyzer.ts#L79)

**Usage**

```ts
new CognitiveLoadAnalyzer(config?)
```

Analyzes and reduces cognitive load for agent memory sets.

## Import

```ts
import { CognitiveLoadAnalyzer } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class CognitiveLoadAnalyzer
new CognitiveLoadAnalyzer(config?: CognitiveLoadConfig): CognitiveLoadAnalyzer
```

## Public Members

<a id="member-computemetrics"></a>
- `computeMetrics(memories: AgentEntity[], estimateTokensFn: (entity: AgentEntity) => number): CognitiveLoadMetrics` — Compute cognitive-load metrics for a collection of memories.
<a id="member-adaptivereduce"></a>
- `adaptiveReduce(memories: AgentEntity[], salienceScores: Map<string, number>, estimateTokensFn: (entity: AgentEntity) => number): AdaptiveReductionResult` — Adaptively reduce a memory set until its cognitive load falls below the configured threshold (or no further reduction is possible). Strategy: iteratively remove the memory with the lowest salience score that is also a member of the most redundant pair.  If no redundant pairs remain but load still exceeds the threshold, continue removing the lowest-salience memory until the threshold is met.
<a id="member-getconfig"></a>
- `getConfig(): Readonly<ResolvedConfig>` — Get the current resolved configuration.

## Examples

**In[1]:=**
```ts
const analyzer = new CognitiveLoadAnalyzer();
const metrics = analyzer.computeMetrics(memories, estimateTokens);
if (metrics.exceedsThreshold) {
  const result = analyzer.adaptiveReduce(memories, salienceMap, estimateTokens);
  console.log(`Kept ${result.retained.length} memories`);
}
```
*Not executed during generation.*

## See Also

[`CognitiveLoadConfig`](CognitiveLoadConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/CognitiveLoadAnalyzer.ts#L79`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/CognitiveLoadAnalyzer.ts#L79)

<!-- END GENERATED -->
