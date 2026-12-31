[MemoryJS Reference](../../index.md) / [agent](index.md) / GroupingResult

# GroupingResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/SummarizationService.ts:86`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SummarizationService.ts#L86)

**Usage**

```ts
interface GroupingResult
```

Result of grouping similar observations.

## Import

```ts
import type { GroupingResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface GroupingResult
```

## Public Members

<a id="member-groups"></a>
- `groups: string[][]` — Groups of similar observations
<a id="member-groupcount"></a>
- `groupCount: number` — Number of groups created
<a id="member-originalcount"></a>
- `originalCount: number` — Original observation count

## See Also

[`ISummarizationProvider`](ISummarizationProvider.md) · [`LLMSummarizationProvider`](LLMSummarizationProvider.md) · [`SummarizationConfig`](SummarizationConfig.md) · [`SummarizationService`](SummarizationService.md) · [`SummarizationServiceOptions`](SummarizationServiceOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SummarizationService.ts#L86`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SummarizationService.ts#L86)

<!-- END GENERATED -->
