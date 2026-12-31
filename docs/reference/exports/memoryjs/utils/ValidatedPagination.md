[MemoryJS Reference](../../index.md) / [utils](index.md) / ValidatedPagination

# ValidatedPagination

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/formatters.ts:81`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/formatters.ts#L81)

**Usage**

```ts
interface ValidatedPagination
```

Validated pagination parameters with helper methods.

## Import

```ts
import type { ValidatedPagination } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ValidatedPagination
```

## Public Members

<a id="member-offset"></a>
- `offset: number` — Validated offset (guaranteed >= 0)
<a id="member-limit"></a>
- `limit: number` — Validated limit (guaranteed within SEARCH_LIMITS.MIN to SEARCH_LIMITS.MAX)
<a id="member-hasmore"></a>
- `hasMore: (totalCount: number) => boolean` — Check if there are more results beyond the current page.

## See Also

[`applyPagination`](applyPagination.md) · [`formatErrorResponse`](formatErrorResponse.md) · [`formatRawResponse`](formatRawResponse.md) · [`formatTextResponse`](formatTextResponse.md) · [`formatToolResponse`](formatToolResponse.md) · [`getPaginationMeta`](getPaginationMeta.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/formatters.ts#L81`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/formatters.ts#L81)

<!-- END GENERATED -->
