[MemoryJS Reference](../../index.md) / [search](index.md) / StructuredQuery

# StructuredQuery

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/LLMQueryPlanner.ts:14`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/LLMQueryPlanner.ts#L14)

**Usage**

```ts
interface StructuredQuery
```

A structured query; `keywords` holds at least one term unless the input was empty.

## Import

```ts
import type { StructuredQuery } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface StructuredQuery
```

## Public Members

<a id="member-keywords"></a>
- `keywords: string[]` — *Unverified: no doc comment*
<a id="member-entitytypes"></a>
- `entityTypes?: string[]` — *Unverified: no doc comment*
<a id="member-timerange"></a>
- `timeRange?: { start: Date; end: Date; }` — *Unverified: no doc comment*
<a id="member-importance"></a>
- `importance?: { min: number; max: number; }` — *Unverified: no doc comment*
<a id="member-tags"></a>
- `tags?: string[]` — *Unverified: no doc comment*
<a id="member-relations"></a>
- `relations?: { type: string; target?: string; }[]` — *Unverified: no doc comment*
<a id="member-limit"></a>
- `limit?: number` — *Unverified: no doc comment*

## See Also

[`LLMProvider`](LLMProvider.md) · [`LLMQueryPlanner`](LLMQueryPlanner.md) · [`LLMQueryPlannerConfig`](LLMQueryPlannerConfig.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/LLMQueryPlanner.ts#L14`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/LLMQueryPlanner.ts#L14)

<!-- END GENERATED -->
