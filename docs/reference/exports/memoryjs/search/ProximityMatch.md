[MemoryJS Reference](../../index.md) / [search](index.md) / ProximityMatch

# ProximityMatch

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/ProximitySearch.ts:16`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/ProximitySearch.ts#L16)

**Usage**

```ts
interface ProximityMatch
```

Result of a proximity match.

## Import

```ts
import type { ProximityMatch } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ProximityMatch
```

## Public Members

<a id="member-entity"></a>
- `entity: Entity` — The matched entity
<a id="member-score"></a>
- `score: number` — Score based on proximity (closer = higher)
<a id="member-mindistance"></a>
- `minDistance: number` — Minimum distance found between terms
<a id="member-matches"></a>
- `matches: ProximityMatchLocation[]` — Detailed match locations

## See Also

[`ProximityMatchLocation`](ProximityMatchLocation.md) · [`ProximitySearch`](ProximitySearch.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/ProximitySearch.ts#L16`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/ProximitySearch.ts#L16)

<!-- END GENERATED -->
