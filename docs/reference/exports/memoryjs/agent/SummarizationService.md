[MemoryJS Reference](../../index.md) / [agent](index.md) / SummarizationService

# SummarizationService

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/SummarizationService.ts:128`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SummarizationService.ts#L128)

**Usage**

```ts
new SummarizationService(config?, options?)
```

Service for summarizing text using LLM or fallback algorithms.

## Import

```ts
import { SummarizationService } from '@danielsimonjr/memoryjs';
```

## Details

- SummarizationService provides text summarization capabilities with:
- LLM provider support (when configured)
- Fallback concatenation for local operation
- Text similarity calculation using TF-IDF
- Observation grouping by similarity

### TypeScript signatures

```ts
class SummarizationService
new SummarizationService(config?: SummarizationConfig, options?: SummarizationServiceOptions): SummarizationService
```

## Public Members

<a id="member-summarize"></a>
- `summarize(texts: string[], query?: string): Promise<string>` — Summarize multiple texts into a single summary. Uses LLM provider if available, otherwise falls back to algorithmic summarization.
<a id="member-calculatesimilarity"></a>
- `calculateSimilarity(text1: string, text2: string): number` — Calculate similarity between two texts using TF-IDF cosine similarity.
<a id="member-groupsimilarobservations"></a>
- `groupSimilarObservations(observations: string[], threshold?: number): Promise<GroupingResult>` — Group similar observations by similarity threshold.
<a id="member-summarizegroups"></a>
- `summarizeGroups(groups: string[][]): Promise<string[]>` — Summarize grouped observations.
<a id="member-isllmavailable"></a>
- `isLLMAvailable(): boolean` — Check if LLM provider is available.
<a id="member-getconfig"></a>
- `getConfig(): Readonly<Required<SummarizationConfig>>` — Get current configuration.
<a id="member-registerprovider"></a>
- `registerProvider(provider: ISummarizationProvider): void` — Register a summarization provider.

## Examples

**In[1]:=**
```ts
const service = new SummarizationService();

// Summarize multiple observations
const summary = await service.summarize([
  'User likes Italian food',
  'User prefers Italian cuisine',
  'User enjoys pasta dishes'
]);

// Calculate similarity between texts
const similarity = service.calculateSimilarity(
  'User likes Italian food',
  'User prefers Italian cuisine'
);

// Group similar observations
const groups = await service.groupSimilarObservations(
  observations,
  0.8 // threshold
);
```
*Not executed during generation.*

## See Also

[`GroupingResult`](GroupingResult.md) · [`ISummarizationProvider`](ISummarizationProvider.md) · [`LLMSummarizationProvider`](LLMSummarizationProvider.md) · [`SummarizationConfig`](SummarizationConfig.md) · [`SummarizationServiceOptions`](SummarizationServiceOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SummarizationService.ts#L128`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SummarizationService.ts#L128)

<!-- END GENERATED -->
