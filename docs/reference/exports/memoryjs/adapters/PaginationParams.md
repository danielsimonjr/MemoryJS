[MemoryJS Reference](../../index.md) / [adapters](index.md) / PaginationParams

# PaginationParams

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/adapters/pagination.ts:14`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/pagination.ts#L14)

**Usage**

```ts
interface PaginationParams
```

pagination — offset/limit + next-cursor helpers for REST handlers.

## Import

```ts
import type { PaginationParams } from '@danielsimonjr/memoryjs';
```

## Details

- Composable utility — handlers parse query params with `parsePaginationParams`, slice their result with `paginate`, and return `{ page, total, nextCursor? }` to the client. Cursor is a stringified next-offset for v1 simplicity; opaque-cursor encoding (HMAC over offset+filters) is a future hardening if drift / scan cost becomes an issue.

### TypeScript signatures

```ts
interface PaginationParams
```

## Public Members

<a id="member-limit"></a>
- `limit: number` — *Unverified: no doc comment*
<a id="member-offset"></a>
- `offset: number` — *Unverified: no doc comment*

## See Also

[`paginate`](paginate.md) · [`PaginatedResult`](PaginatedResult.md) · [`ParsePaginationOptions`](ParsePaginationOptions.md) · [`parsePaginationParams`](parsePaginationParams.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/pagination.ts#L14`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/pagination.ts#L14)

<!-- END GENERATED -->
