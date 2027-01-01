[MemoryJS Reference](../../index.md) / [adapters](index.md) / PaginatedResult

# PaginatedResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/adapters/pagination.ts:32`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/pagination.ts#L32)

**Usage**

```ts
interface PaginatedResult
```

One page of items, with the source total and an optional cursor to the next page.

## Import

```ts
import type { PaginatedResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PaginatedResult<T>
```

## Public Members

<a id="member-page"></a>
- `page: T[]` — *Unverified: no doc comment*
<a id="member-total"></a>
- `total: number` — Total items in the source array (before slicing).
<a id="member-nextcursor"></a>
- `nextCursor?: string` — Stringified next-offset when more items remain; absent on final page.

## See Also

[`paginate`](paginate.md) · [`PaginationParams`](PaginationParams.md) · [`ParsePaginationOptions`](ParsePaginationOptions.md) · [`parsePaginationParams`](parsePaginationParams.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/pagination.ts#L32`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/pagination.ts#L32)

<!-- END GENERATED -->
