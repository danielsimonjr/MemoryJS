[MemoryJS Reference](../../index.md) / [agent](index.md) / QueryRewriter

# QueryRewriter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/retrieval/QueryRewriter.ts:44`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/retrieval/QueryRewriter.ts#L44)

**Usage**

```ts
new QueryRewriter()
```

Expands a query with frequent tokens from result snippets. The rewriter needs no LLM.

## Import

```ts
import { QueryRewriter } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class QueryRewriter
new QueryRewriter(): QueryRewriter
```

## Public Members

<a id="member-rewrite"></a>
- `rewrite(query: string, snippets: ReadonlyArray<string>, expansionLimit?: number): RewriteResult` — Expand `query` with the top-`expansionLimit` co-occurring tokens from `snippets`. Tokens already present in the query (case- insensitive) and stopwords are excluded.

## See Also

[`RewriteResult`](RewriteResult.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/retrieval/QueryRewriter.ts#L44`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/retrieval/QueryRewriter.ts#L44)

<!-- END GENERATED -->
