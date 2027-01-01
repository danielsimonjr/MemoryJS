[MemoryJS Reference](../../index.md) / [types](index.md) / SummarizationResult

# SummarizationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:2118`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2118)

**Usage**

```ts
interface SummarizationResult
```

Result of observation summarization.

## Import

```ts
import type { SummarizationResult } from '@danielsimonjr/memoryjs';
```

## Details

- Provides detailed statistics about the summarization operation including compression metrics and provenance tracking.

### TypeScript signatures

```ts
interface SummarizationResult
```

## Public Members

<a id="member-originalcount"></a>
- `originalCount: number` — Number of original observations
<a id="member-summarycount"></a>
- `summaryCount: number` — Number of summary observations
<a id="member-compressionratio"></a>
- `compressionRatio: number` — Compression ratio (original / summary)
<a id="member-summaries"></a>
- `summaries: string[]` — The generated summaries
<a id="member-sourceobservations"></a>
- `sourceObservations: string[][]` — Source observations for each summary (for provenance)

## Examples

**In[1]:=**
```ts
const result = await pipeline.summarizeObservations(entity);
console.log(`Compressed ${result.originalCount} to ${result.summaryCount}`);
console.log(`Compression ratio: ${result.compressionRatio.toFixed(2)}x`);
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L2118`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L2118)

<!-- END GENERATED -->
