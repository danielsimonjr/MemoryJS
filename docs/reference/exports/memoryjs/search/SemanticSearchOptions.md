[MemoryJS Reference](../../index.md) / [search](index.md) / SemanticSearchOptions

# SemanticSearchOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/SemanticSearch.ts:106`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SemanticSearch.ts#L106)

**Usage**

```ts
interface SemanticSearchOptions
```

Optional collaborators for `SemanticSearch`, such as the embedding cache.

## Import

```ts
import type { SemanticSearchOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SemanticSearchOptions
```

## Public Members

<a id="member-embeddingcache"></a>
- `embeddingCache?: EmbeddingCache` — Optional text-to-vector cache, normally wired by ManagerContext.
<a id="member-resolveentity"></a>
- `resolveEntity?: ((name: string, graph: ReadonlyKnowledgeGraph) => Entity | undefined)` — Optional authoritative lookup; called only for hits. Must reflect the supplied graph.
<a id="member-oncacheinsert"></a>
- `onCacheInsert?: (() => void)` — Called after one or more embeddings are inserted into the cache.

## See Also

[`entityToText`](entityToText.md) · [`SemanticSearch`](SemanticSearch.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/SemanticSearch.ts#L106`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/SemanticSearch.ts#L106)

<!-- END GENERATED -->
