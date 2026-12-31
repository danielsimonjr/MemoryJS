[MemoryJS Reference](../../index.md) / [agent](index.md) / NavigationMap

# NavigationMap

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/CorpusMapper.ts:85`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/CorpusMapper.ts#L85)

**Usage**

```ts
interface NavigationMap
```

Result of a corpus mapping.

## Import

```ts
import type { NavigationMap } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface NavigationMap
```

## Public Members

<a id="member-rootid"></a>
- `rootId: string | undefined` — Name of the root navigation node, or `undefined` for an empty corpus.
<a id="member-levels"></a>
- `levels: number` — Level of the root (0 when there is no root).
<a id="member-nodecount"></a>
- `nodeCount: number` — Number of navigation nodes in the map (leaves plus summaries).
<a id="member-conflicts"></a>
- `conflicts: { ref: string; hash: string; }[]` — Second versions of a `ref` whose text differed from the first (the first is kept).

## See Also

[`CorpusMapOptions`](CorpusMapOptions.md) · [`CorpusMapper`](CorpusMapper.md) · [`CorpusMapperDeps`](CorpusMapperDeps.md) · [`CorpusSource`](CorpusSource.md) · [`DEFAULT_MAP_CONCURRENCY`](DEFAULT_MAP_CONCURRENCY.md) · [`DEFAULT_SHARD_SIZE`](DEFAULT_SHARD_SIZE.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/CorpusMapper.ts#L85`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/CorpusMapper.ts#L85)

<!-- END GENERATED -->
