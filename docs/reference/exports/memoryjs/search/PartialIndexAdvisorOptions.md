[MemoryJS Reference](../../index.md) / [search](index.md) / PartialIndexAdvisorOptions

# PartialIndexAdvisorOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/PartialIndexAdvisor.ts:51`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/PartialIndexAdvisor.ts#L51)

**Usage**

```ts
interface PartialIndexAdvisorOptions
```

Options for the advisor.

## Import

```ts
import type { PartialIndexAdvisorOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface PartialIndexAdvisorOptions
```

## Public Members

<a id="member-minsupport"></a>
- `minSupport?: number` — Minimum observed count before a pattern is recommended (default: 25).
<a id="member-maxindexes"></a>
- `maxIndexes?: number` — Maximum number of advisor-managed indexes to keep live (default: 16).
<a id="member-enabled"></a>
- `enabled?: boolean` — Explicitly enable or disable the advisor, bypassing the `MEMORY_SQLITE_AUTO_INDEX` env read. Omit to use the env var.

## See Also

[`FilterObservation`](FilterObservation.md) · [`IndexRecommendation`](IndexRecommendation.md) · [`PartialIndexAdvisor`](PartialIndexAdvisor.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/PartialIndexAdvisor.ts#L51`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/search/PartialIndexAdvisor.ts#L51)

<!-- END GENERATED -->
