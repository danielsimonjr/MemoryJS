[MemoryJS Reference](../../index.md) / [agent](index.md) / CorpusMapperDeps

# CorpusMapperDeps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/CorpusMapper.ts:97`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/CorpusMapper.ts#L97)

**Usage**

```ts
interface CorpusMapperDeps
```

Storage and optional helpers used by CorpusMapper.

## Import

```ts
import type { CorpusMapperDeps } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CorpusMapperDeps
```

## Public Members

<a id="member-storage"></a>
- `storage: IGraphStorage` — Storage that holds the navigation entities.
<a id="member-entitymanager"></a>
- `entityManager?: EntityManager` — Write path (pass `ctx.entityManager` for governance).
<a id="member-relationmanager"></a>
- `relationManager?: RelationManager` — Relation path.
<a id="member-summarizer"></a>
- `summarizer?: SummarizationService` — Summariser (default: an unconfigured `SummarizationService`, which uses the heuristic).
<a id="member-keywords"></a>
- `keywords?: KeywordExtractor` — Keyword extractor (default: a fresh `KeywordExtractor`).

## See Also

[`CorpusMapOptions`](CorpusMapOptions.md) · [`CorpusMapper`](CorpusMapper.md) · [`CorpusSource`](CorpusSource.md) · [`DEFAULT_MAP_CONCURRENCY`](DEFAULT_MAP_CONCURRENCY.md) · [`DEFAULT_SHARD_SIZE`](DEFAULT_SHARD_SIZE.md) · [`LOCATED_AT_RELATION`](LOCATED_AT_RELATION.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/CorpusMapper.ts#L97`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/CorpusMapper.ts#L97)

<!-- END GENERATED -->
