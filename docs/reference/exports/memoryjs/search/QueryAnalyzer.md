[MemoryJS Reference](../../index.md) / [search](index.md) / QueryAnalyzer

# QueryAnalyzer

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/QueryAnalyzer.ts:100`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryAnalyzer.ts#L100)

**Usage**

```ts
new QueryAnalyzer()
```

Extracts structured information from natural language queries with rule-based heuristics.

## Import

```ts
import { QueryAnalyzer } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class QueryAnalyzer
new QueryAnalyzer(): QueryAnalyzer
```

## Public Members

<a id="member-analyze"></a>
- `analyze(query: string): QueryAnalysis` — Returns the entities, temporal range, question type, complexity, confidence and sub-queries of a query.

## See Also

[`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md) · [`BloomPreScreener`](BloomPreScreener.md) · [`BloomPreScreenerOptions`](BloomPreScreenerOptions.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/QueryAnalyzer.ts#L100`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/QueryAnalyzer.ts#L100)

<!-- END GENERATED -->
