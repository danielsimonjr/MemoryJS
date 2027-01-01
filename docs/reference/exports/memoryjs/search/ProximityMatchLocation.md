[MemoryJS Reference](../../index.md) / [search](index.md) / ProximityMatchLocation

# ProximityMatchLocation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/ProximitySearch.ts:30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/ProximitySearch.ts#L30)

**Usage**

```ts
interface ProximityMatchLocation
```

Location where proximity match was found.

## Import

```ts
import type { ProximityMatchLocation } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ProximityMatchLocation
```

## Public Members

<a id="member-field"></a>
- `field: string` — Field where match was found
<a id="member-positions"></a>
- `positions: Map<string, number[]>` — Term positions in the text
<a id="member-distance"></a>
- `distance: number` — Distance between terms

## See Also

[`ProximityMatch`](ProximityMatch.md) · [`ProximitySearch`](ProximitySearch.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/ProximitySearch.ts#L30`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/ProximitySearch.ts#L30)

<!-- END GENERATED -->
