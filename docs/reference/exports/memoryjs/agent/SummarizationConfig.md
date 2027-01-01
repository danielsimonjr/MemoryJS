[MemoryJS Reference](../../index.md) / [agent](index.md) / SummarizationConfig

# SummarizationConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/SummarizationService.ts:70`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SummarizationService.ts#L70)

**Usage**

```ts
interface SummarizationConfig
```

Configuration for SummarizationService.

## Import

```ts
import type { SummarizationConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SummarizationConfig
```

## Public Members

<a id="member-provider"></a>
- `provider?: string` — Provider name ('openai', 'local', or 'none')
<a id="member-apikey"></a>
- `apiKey?: string` — API key for LLM provider
<a id="member-model"></a>
- `model?: string` — Model to use for summarization
<a id="member-maxtokens"></a>
- `maxTokens?: number` — Maximum tokens for summary output
<a id="member-defaultsimilaritythreshold"></a>
- `defaultSimilarityThreshold?: number` — Default similarity threshold (0-1)

## See Also

[`GroupingResult`](GroupingResult.md) · [`ISummarizationProvider`](ISummarizationProvider.md) · [`LLMSummarizationProvider`](LLMSummarizationProvider.md) · [`SummarizationService`](SummarizationService.md) · [`SummarizationServiceOptions`](SummarizationServiceOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SummarizationService.ts#L70`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SummarizationService.ts#L70)

<!-- END GENERATED -->
