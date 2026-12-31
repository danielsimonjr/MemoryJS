[MemoryJS Reference](../../index.md) / [agent](index.md) / LLMSummarizationProvider

# LLMSummarizationProvider

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/SummarizationService.ts:40`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SummarizationService.ts#L40)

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

### TypeScript signatures

```ts
class LLMSummarizationProvider
new LLMSummarizationProvider(llm: LLMProvider, maxTokens: number): LLMSummarizationProvider
```

## Public Members

<a id="member-isavailable"></a>
- `isAvailable(): boolean` — *Unverified: no doc comment*
<a id="member-summarize"></a>
- `summarize(texts: string[], query?: string): Promise<string>` — *Unverified: no doc comment*

## See Also

[`GroupingResult`](GroupingResult.md) · [`ISummarizationProvider`](ISummarizationProvider.md) · [`SummarizationConfig`](SummarizationConfig.md) · [`SummarizationService`](SummarizationService.md) · [`SummarizationServiceOptions`](SummarizationServiceOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SummarizationService.ts#L40`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SummarizationService.ts#L40)

<!-- END GENERATED -->
