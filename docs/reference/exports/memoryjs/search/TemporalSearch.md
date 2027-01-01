[MemoryJS Reference](../../index.md) / [search](index.md) / TemporalSearch

# TemporalSearch

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/TemporalSearch.ts:56`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/TemporalSearch.ts#L56)

**Usage**

```ts
new TemporalSearch(storage)
```

Searches entities by time range.

## Import

```ts
import { TemporalSearch } from '@danielsimonjr/memoryjs';
```

## Details

- Supports both JSONL and SQLite backends via the shared IGraphStorage interface — all filtering is performed in-memory after loading the graph, so behaviour is identical for both backends.

### TypeScript signatures

```ts
class TemporalSearch
new TemporalSearch(storage: GraphStorage): TemporalSearch
```

## Public Members

<a id="member-searchbytimerange"></a>
- `searchByTimeRange(range: ParsedTemporalRange, options?: TemporalSearchOptions): Promise<Entity[]>` — Return all entities whose relevant timestamp falls within `range`.
<a id="member-searchbytimequery"></a>
- `searchByTimeQuery(query: string, options?: TemporalSearchOptions, referenceDate?: Date): Promise<Entity[]>` — Convenience method: parse a natural language string and search. Returns an empty array (not null) if the expression cannot be parsed.

## Examples

**In[1]:=**
```ts
const storage = new GraphStorage('./memory.jsonl');
const ts = new TemporalSearch(storage);

const range = new TemporalQueryParser()
  .parseTemporalExpression('last hour')!;

const entities = await ts.searchByTimeRange(range);
```
*Not executed during generation.*

## See Also

[`TemporalFilterField`](TemporalFilterField.md) · [`TemporalSearchOptions`](TemporalSearchOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/TemporalSearch.ts#L56`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/TemporalSearch.ts#L56)

<!-- END GENERATED -->
