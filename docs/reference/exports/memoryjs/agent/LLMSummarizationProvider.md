[MemoryJS Reference](../../index.md) / [agent](index.md) / LLMSummarizationProvider

# LLMSummarizationProvider

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/SummarizationService.ts:40`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/SummarizationService.ts#L40)

**Usage**

```ts
new LLMSummarizationProvider(llm, maxTokens)
```

Summarization provider that asks an LLM for one summary.

## Import

```ts
import { LLMSummarizationProvider } from '@danielsimonjr/memoryjs';
```

## Details

- The prompt carries the optional query. The reply is clipped to the word limit derived from maxTokens. An empty reply throws, so the service falls back to the algorithmic summary.

## TypeScript Signatures

```ts
class LLMSummarizationProvider
new LLMSummarizationProvider(llm: LLMProvider, maxTokens: number): LLMSummarizationProvider
```

## Public Members

<a id="member-isavailable"></a>
- `isAvailable(): boolean` — Check if provider is available
<a id="member-summarize"></a>
- `summarize(texts: string[], query?: string): Promise<string>` — Summarize multiple texts into one, optionally focused on a query

## See Also

[`GroupingResult`](GroupingResult.md) · [`ISummarizationProvider`](ISummarizationProvider.md) · [`SummarizationConfig`](SummarizationConfig.md) · [`SummarizationService`](SummarizationService.md) · [`SummarizationServiceOptions`](SummarizationServiceOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SummarizationService.ts#L40`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/SummarizationService.ts#L40)

<!-- END GENERATED -->
