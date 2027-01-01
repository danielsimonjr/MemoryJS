[MemoryJS Reference](../../index.md) / [agent](index.md) / CorpusMapper

# CorpusMapper

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/bootstrap/CorpusMapper.ts:168`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/CorpusMapper.ts#L168)

**Usage**

```ts
new CorpusMapper(deps)
```

Builds navigation maps over corpora. Deterministic for the same inputs: node names derive from source refs and child names, and summaries come from the same summariser.

## Import

```ts
import { CorpusMapper } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class CorpusMapper
new CorpusMapper(deps: CorpusMapperDeps): CorpusMapper
```

## Public Members

<a id="member-map"></a>
- `map(sources: CorpusSource[], options?: CorpusMapOptions): Promise<NavigationMap>` — Map a corpus into a navigation tree and persist it.

## Examples

**In[1]:=**
```ts
const mapper = new CorpusMapper({ storage });
const map = await mapper.map(sources, { shardSize: 8 });
```
*Not executed during generation.*

## See Also

[`CorpusMapOptions`](CorpusMapOptions.md) · [`CorpusMapperDeps`](CorpusMapperDeps.md) · [`CorpusSource`](CorpusSource.md) · [`DEFAULT_MAP_CONCURRENCY`](DEFAULT_MAP_CONCURRENCY.md) · [`DEFAULT_SHARD_SIZE`](DEFAULT_SHARD_SIZE.md) · [`LOCATED_AT_RELATION`](LOCATED_AT_RELATION.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/CorpusMapper.ts#L168`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/CorpusMapper.ts#L168)

<!-- END GENERATED -->
