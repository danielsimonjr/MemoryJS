[MemoryJS Reference](../../index.md) / [search](index.md) / ReflectionManager

# ReflectionManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/ReflectionManager.ts:109`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/ReflectionManager.ts#L109)

**Usage**

```ts
new ReflectionManager(hybridSearch, analyzer)
```

Retrieves results iteratively, refining the query and raising the limit until the results are adequate.

## Import

```ts
import { ReflectionManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class ReflectionManager
new ReflectionManager(hybridSearch: HybridSearchManager, analyzer: QueryAnalyzer): ReflectionManager
```

## Public Members

<a id="member-retrievewithreflection"></a>
- `retrieveWithReflection(graph: ReadonlyKnowledgeGraph, query: string, options?: ReflectionOptions): Promise<ReflectionResult>` — Runs the search, adequacy check and refinement loop and returns the merged results with the history.

## See Also

[`RefinementHistoryEntry`](RefinementHistoryEntry.md) · [`ReflectionOptions`](ReflectionOptions.md) · [`ReflectionResult`](ReflectionResult.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/ReflectionManager.ts#L109`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/ReflectionManager.ts#L109)

<!-- END GENERATED -->
