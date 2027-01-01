[MemoryJS Reference](../../index.md) / [search](index.md) / IndexRecommendation

# IndexRecommendation

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/search/PartialIndexAdvisor.ts:39`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/PartialIndexAdvisor.ts#L39)

**Usage**

```ts
interface IndexRecommendation
```

A recommendation worth materialising as a partial index.

## Import

```ts
import type { IndexRecommendation } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface IndexRecommendation
```

## Public Members

<a id="member-indexname"></a>
- `indexName: string` — Stable name — the advisor uses this for `CREATE INDEX IF NOT EXISTS`.
<a id="member-column"></a>
- `column: "entityType" | "projectId"` — Column being indexed on the `entities` table.
<a id="member-value"></a>
- `value: string` — Literal value the partial index is restricted to.
<a id="member-support"></a>
- `support: number` — Observed query count for this pattern.

## See Also

[`FilterObservation`](FilterObservation.md) · [`PartialIndexAdvisor`](PartialIndexAdvisor.md) · [`PartialIndexAdvisorOptions`](PartialIndexAdvisorOptions.md) · [`AdaptiveDepthConfig`](AdaptiveDepthConfig.md) · [`AdequacyCheck`](AdequacyCheck.md) · [`BasicSearch`](BasicSearch.md)

## Reference

- [Public API index](../../../API.md)
- [search category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/search/PartialIndexAdvisor.ts#L39`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/search/PartialIndexAdvisor.ts#L39)

<!-- END GENERATED -->
