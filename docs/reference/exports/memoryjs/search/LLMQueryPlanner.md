[MemoryJS Reference](../../index.md) / [search](index.md) / LLMQueryPlanner

# LLMQueryPlanner

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/LLMQueryPlanner.ts:162`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/LLMQueryPlanner.ts#L162)

**Usage**

```ts
new LLMQueryPlanner(config)
```

Decomposes natural language queries into StructuredQuery objects; an LLM failure falls back to keywords.

## Import

```ts
import { LLMQueryPlanner } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class LLMQueryPlanner
new LLMQueryPlanner(config?: LLMQueryPlannerConfig): LLMQueryPlanner
```

## Public Members

<a id="member-defaultlimit"></a>
- `readonly defaultLimit: number` — *Unverified: no doc comment*
<a id="member-planquery"></a>
- `planQuery(naturalLanguage: string): Promise<StructuredQuery>` — Plans a query with the LLM provider when one is set and its answer is valid, else with the keyword fallback.
<a id="member-keywordfallback"></a>
- `keywordFallback(text: string): StructuredQuery` — Extracts the distinct lowercase words of at least two characters that are not stop words.

## See Also

[`LLMProvider`](LLMProvider.md) · [`LLMQueryPlannerConfig`](LLMQueryPlannerConfig.md) · [`StructuredQuery`](StructuredQuery.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/LLMQueryPlanner.ts#L162`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/LLMQueryPlanner.ts#L162)

<!-- END GENERATED -->
