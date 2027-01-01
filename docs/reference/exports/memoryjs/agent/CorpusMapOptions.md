[MemoryJS Reference](../../index.md) / [agent](index.md) / CorpusMapOptions

# CorpusMapOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/CorpusMapper.ts:73`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/CorpusMapper.ts#L73)

**Usage**

```ts
interface CorpusMapOptions
```

Options for CorpusMapper.map.

## Import

```ts
import type { CorpusMapOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface CorpusMapOptions
```

## Public Members

<a id="member-partitioner"></a>
- `partitioner?: Partitioner` — Shard partitioner (default: by `metadata.group` when present, else fixed-size chunks).
<a id="member-shardsize"></a>
- `shardSize?: number` — Fixed shard size and fold fan-in, an integer of at least 2 (default 8).
<a id="member-concurrency"></a>
- `concurrency?: number` — Parallel calls for loaders, summaries and folds (default 4).
<a id="member-signal"></a>
- `signal?: AbortSignal` — Cancels pending work; the call rejects with `AbortError`.

## See Also

[`CorpusMapper`](CorpusMapper.md) · [`CorpusMapperDeps`](CorpusMapperDeps.md) · [`CorpusSource`](CorpusSource.md) · [`DEFAULT_MAP_CONCURRENCY`](DEFAULT_MAP_CONCURRENCY.md) · [`DEFAULT_SHARD_SIZE`](DEFAULT_SHARD_SIZE.md) · [`LOCATED_AT_RELATION`](LOCATED_AT_RELATION.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/CorpusMapper.ts#L73`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/CorpusMapper.ts#L73)

<!-- END GENERATED -->
