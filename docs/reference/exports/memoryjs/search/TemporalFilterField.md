[MemoryJS Reference](../../index.md) / [search](index.md) / TemporalFilterField

# TemporalFilterField

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/search/TemporalSearch.ts:22`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/TemporalSearch.ts#L22)

**Usage**

```ts
type TemporalFilterField
```

Which timestamp field(s) to filter against.

## Import

```ts
import type { TemporalFilterField } from '@danielsimonjr/memoryjs';
```

## Details

- `createdAt`: Match entities created within the range.
- `lastModified`: Match entities last modified within the range.
- `any`: Match if *either* timestamp falls within the range.

### TypeScript signatures

```ts
type TemporalFilterField = 'createdAt' | 'lastModified' | 'any';
```

## See Also

[`TemporalSearch`](TemporalSearch.md) · [`TemporalSearchOptions`](TemporalSearchOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md) · [`BloomFilter`](BloomFilter.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/TemporalSearch.ts#L22`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/TemporalSearch.ts#L22)

<!-- END GENERATED -->
