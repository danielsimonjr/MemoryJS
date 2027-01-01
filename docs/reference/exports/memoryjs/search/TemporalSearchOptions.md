[MemoryJS Reference](../../index.md) / [search](index.md) / TemporalSearchOptions

# TemporalSearchOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/TemporalSearch.ts:27`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/TemporalSearch.ts#L27)

**Usage**

```ts
interface TemporalSearchOptions
```

Options for temporal search.

## Import

```ts
import type { TemporalSearchOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface TemporalSearchOptions
```

## Public Members

<a id="member-field"></a>
- `field?: TemporalFilterField` — Which timestamp field to filter on (default: `any`).
<a id="member-includeundated"></a>
- `includeUndated?: boolean` — If true, treat entities with no timestamps as matching (default: false).

## See Also

[`TemporalFilterField`](TemporalFilterField.md) · [`TemporalSearch`](TemporalSearch.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/TemporalSearch.ts#L27`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/TemporalSearch.ts#L27)

<!-- END GENERATED -->
