[MemoryJS Reference](../../index.md) / [search](index.md) / ProximitySearch

# ProximitySearch

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/search/ProximitySearch.ts:54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/ProximitySearch.ts#L54)

**Usage**

```ts
new ProximitySearch()
```

Proximity search implementation.

## Import

```ts
import { ProximitySearch } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class ProximitySearch
new ProximitySearch(): ProximitySearch
```

## Public Members

<a id="member-static-calculateproximityscore"></a>
- `static calculateProximityScore(text: string, term1: string, term2: string, maxDistance: number): number | null` — Calculate proximity score between two specific terms.
<a id="member-search"></a>
- `search(entities: Entity[], node: ProximityNode): ProximityMatch[]` — Search for entities where terms appear within distance.

## Examples

**In[1]:=**
```ts
const search = new ProximitySearch();

// Find entities where "machine" and "learning" appear within 3 words
const results = search.search(entities, {
  type: 'proximity',
  terms: ['machine', 'learning'],
  distance: 3
});
```
*Not executed during generation.*

## See Also

[`ProximityMatch`](ProximityMatch.md) · [`ProximityMatchLocation`](ProximityMatchLocation.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/ProximitySearch.ts#L54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/ProximitySearch.ts#L54)

<!-- END GENERATED -->
