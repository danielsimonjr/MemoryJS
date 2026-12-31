[MemoryJS Reference](../../index.md) / [agent](index.md) / CorpusSource

# CorpusSource

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/CorpusMapper.ts:53`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/CorpusMapper.ts#L53)

**Usage**

```ts
interface CorpusSource
```

One document of the corpus.

## Import

```ts
import type { CorpusSource } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface CorpusSource
```

## Public Members

<a id="member-ref"></a>
- `ref: string` — Stable reference (path, URL or id). Leaves are keyed by it.
<a id="member-title"></a>
- `title?: string` — Optional display title (defaults to the ref).
<a id="member-text"></a>
- `text?: string` — Full text. Either this or `loader` must be given.
<a id="member-loader"></a>
- `loader?: () => Promise<string>` — Lazy text loader, used when `text` is absent.
<a id="member-metadata"></a>
- `metadata?: Record<string, unknown>` — Free-form metadata; `group` drives the default partitioner.

## See Also

[`CorpusMapOptions`](CorpusMapOptions.md) · [`CorpusMapper`](CorpusMapper.md) · [`CorpusMapperDeps`](CorpusMapperDeps.md) · [`DEFAULT_MAP_CONCURRENCY`](DEFAULT_MAP_CONCURRENCY.md) · [`DEFAULT_SHARD_SIZE`](DEFAULT_SHARD_SIZE.md) · [`LOCATED_AT_RELATION`](LOCATED_AT_RELATION.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/CorpusMapper.ts#L53`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/CorpusMapper.ts#L53)

<!-- END GENERATED -->
