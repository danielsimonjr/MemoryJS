[MemoryJS Reference](../../index.md) / [agent](index.md) / Partitioner

# Partitioner

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/bootstrap/CorpusMapper.ts:70`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/CorpusMapper.ts#L70)

**Usage**

```ts
type Partitioner
```

Splits sources into shards. Every input source must appear in exactly one shard and no shard may be empty; the mapper rejects anything else.

## Import

```ts
import type { Partitioner } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type Partitioner = (sources: CorpusSource[]) => CorpusSource[][];
```

## See Also

[`CorpusMapOptions`](CorpusMapOptions.md) · [`CorpusMapper`](CorpusMapper.md) · [`CorpusMapperDeps`](CorpusMapperDeps.md) · [`CorpusSource`](CorpusSource.md) · [`DEFAULT_MAP_CONCURRENCY`](DEFAULT_MAP_CONCURRENCY.md) · [`DEFAULT_SHARD_SIZE`](DEFAULT_SHARD_SIZE.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/CorpusMapper.ts#L70`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/CorpusMapper.ts#L70)

<!-- END GENERATED -->
