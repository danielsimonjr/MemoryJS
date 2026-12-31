[MemoryJS Reference](../../index.md) / [agent](index.md) / ISummarizationProvider

# ISummarizationProvider

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/SummarizationService.ts:18`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/SummarizationService.ts#L18)

**Usage**

```ts
interface ISummarizationProvider
```

Interface for summarization providers.

## Import

```ts
import type { ISummarizationProvider } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ISummarizationProvider
```

## Public Members

<a id="member-summarize"></a>
- `summarize(texts: string[], query?: string): Promise<string>` — Summarize multiple texts into one, optionally focused on a query
<a id="member-isavailable"></a>
- `isAvailable(): boolean` — Check if provider is available

## See Also

[`GroupingResult`](GroupingResult.md) · [`LLMSummarizationProvider`](LLMSummarizationProvider.md) · [`SummarizationConfig`](SummarizationConfig.md) · [`SummarizationService`](SummarizationService.md) · [`SummarizationServiceOptions`](SummarizationServiceOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SummarizationService.ts#L18`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/SummarizationService.ts#L18)

<!-- END GENERATED -->
