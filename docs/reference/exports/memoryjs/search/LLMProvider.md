[MemoryJS Reference](../../index.md) / [search](index.md) / LLMProvider

# LLMProvider

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/LLMQueryPlanner.ts:9`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/LLMQueryPlanner.ts#L9)

**Usage**

```ts
interface LLMProvider
```

Provider of LLM text completion; implement it to use any LLM backend.

## Import

```ts
import type { LLMProvider } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface LLMProvider
```

## Public Members

<a id="member-complete"></a>
- `complete(prompt: string): Promise<string>` — *Unverified: no doc comment*

## See Also

[`LLMQueryPlanner`](LLMQueryPlanner.md) · [`LLMQueryPlannerConfig`](LLMQueryPlannerConfig.md) · [`StructuredQuery`](StructuredQuery.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/LLMQueryPlanner.ts#L9`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/LLMQueryPlanner.ts#L9)

<!-- END GENERATED -->
